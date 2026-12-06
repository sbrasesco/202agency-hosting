<?php
/**
 * Endpoint /api/contact del sitio Airo replicado para Hostinger.
 * Recibe el mismo JSON que el formulario original y envía el correo por SMTP.
 */
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$cfg = require __DIR__ . '/config.php';

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid payload']);
    exit;
}

$name    = trim((string)($data['name'] ?? ''));
$company = trim((string)($data['company'] ?? ''));
$email   = trim((string)($data['email'] ?? ''));
$role    = trim((string)($data['role'] ?? ''));
$message = trim((string)($data['message'] ?? ''));
$privacy = !empty($data['privacy']);

if ($name === '' || $email === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Faltan campos obligatorios o el email no es válido']);
    exit;
}

$body  = "Nuevo mensaje desde el formulario de contacto web\r\n\r\n";
$body .= "Nombre: $name\r\n";
$body .= "Empresa: $company\r\n";
$body .= "Email: $email\r\n";
$body .= "Rol: $role\r\n";
$body .= "Privacidad aceptada: " . ($privacy ? 'Sí' : 'No') . "\r\n\r\n";
$body .= "Mensaje:\r\n$message\r\n";

function smtp_read($fp) {
    $line = fgets($fp, 1024);
    if ($line === false) {
        throw new RuntimeException('SMTP closed connection');
    }
    return $line;
}

function smtp_expect($fp, $expected) {
    $last = '';
    do {
        $line = smtp_read($fp);
        $last = $line;
    } while (strlen($line) >= 4 && $line[3] === '-');
    if (strpos($last, (string)$expected) !== 0) {
        throw new RuntimeException('SMTP unexpected response: ' . trim($last));
    }
    return $last;
}

try {
    $fp = fsockopen('ssl://' . $cfg['smtp_host'], (int)$cfg['smtp_port'], $errno, $errstr, 20);
    if (!$fp) {
        throw new RuntimeException('SMTP connect failed: ' . $errstr);
    }
    smtp_expect($fp, 220);

    fwrite($fp, "EHLO 202agency.com\r\n");
    smtp_expect($fp, 250);

    fwrite($fp, "AUTH LOGIN\r\n");
    smtp_expect($fp, 334);
    fwrite($fp, base64_encode($cfg['smtp_user']) . "\r\n");
    smtp_expect($fp, 334);
    fwrite($fp, base64_encode($cfg['smtp_pass']) . "\r\n");
    smtp_expect($fp, 235);

    $from = $cfg['from'];
    $to   = $cfg['to'];
    fwrite($fp, "MAIL FROM:<$from>\r\n");
    smtp_expect($fp, 250);
    fwrite($fp, "RCPT TO:<$to>\r\n");
    smtp_expect($fp, 250);
    fwrite($fp, "DATA\r\n");
    smtp_expect($fp, 354);

    $safeName = str_replace(["\r", "\n"], '', $name);
    $safeBody = preg_replace('/^\./m', '..', str_replace(["\r\n", "\r"], "\n", $body));
    $safeBody = str_replace("\n", "\r\n", $safeBody);
    $subject = 'Nuevo contacto web: ' . $safeName;
    $headers  = "From: " . $cfg['from_name'] . " <$from>\r\n";
    $headers .= "To: <$to>\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $headers .= "Content-Transfer-Encoding: 8bit\r\n";
    $payload = "Subject: $subject\r\n" . $headers . "\r\n" . $safeBody . "\r\n.\r\n";
    fwrite($fp, $payload);
    smtp_expect($fp, 250);

    fwrite($fp, "QUIT\r\n");
    fclose($fp);

    echo json_encode(['ok' => true]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => 'No se pudo enviar el mensaje. Intentá más tarde.']);
}
