<?php
// Replaces the former Next.js POST /api/send-email route. Secrets live in
// api/private/send-email.config.php (web-blocked by .htaccess, never committed).
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['error' => 'Method not allowed']); exit; }

$cfgFile = __DIR__ . '/private/send-email.config.php';
$cfg = is_file($cfgFile) ? require $cfgFile : null;
if (!$cfg || empty($cfg['api_key'])) { http_response_code(500); echo json_encode(['error' => 'Email config unavailable']); exit; }

$in = json_decode(file_get_contents('php://input'), true) ?: [];
$name = trim($in['name'] ?? ''); $number = trim($in['number'] ?? '');
$email = trim($in['email'] ?? ''); $msg = trim($in['message'] ?? '');
if ($name === '' || $msg === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400); echo json_encode(['error' => 'Missing required fields']); exit;
}
$e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');

$adminHtml = '<div style="font-family:Arial,sans-serif;color:#333;max-width:600px;margin:0 auto;">'
  . '<h2 style="color:#FE4300;border-bottom:2px solid #FE4300;padding-bottom:10px;">New Contact Form Submission</h2>'
  . '<p><strong>Name:</strong> ' . $e($name) . '</p><p><strong>Phone:</strong> ' . $e($number) . '</p>'
  . '<p><strong>Email:</strong> ' . $e($email) . '</p><p><strong>Message:</strong></p>'
  . '<div style="background:#f5f5f5;padding:15px;border-left:4px solid #FE4300;border-radius:5px;">' . nl2br($e($msg)) . '</div>'
  . '<p style="color:#999;font-size:12px;">Sent from your portfolio contact form at SystemMindz</p></div>';

$userHtml = '<div style="font-family:Arial,sans-serif;color:#333;max-width:600px;margin:0 auto;">'
  . '<h2 style="color:#FE4300;">Thank You for Reaching Out!</h2>'
  . '<p>Hi <strong>' . $e($name) . '</strong>,</p>'
  . '<p>Thank you for getting in touch. I have received your message and will get back to you within 24-48 hours.</p>'
  . '<p>Best regards,<br/><strong style="color:#FE4300;">Sharan M Neeli</strong><br/>Full Stack Developer<br/>'
  . '<a href="https://systemmindz.com" style="color:#FE4300;">SystemMindz</a></p></div>';

function zepto(array $cfg, array $payload): int {
    $ch = curl_init($cfg['api_url'] ?? 'https://api.zeptomail.in/v1.1/email');
    curl_setopt_array($ch, [
        CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15,
        CURLOPT_HTTPHEADER => ['Accept: application/json', 'Content-Type: application/json',
            'Authorization: Zoho-enczapikey ' . trim($cfg['api_key'])],
        CURLOPT_POSTFIELDS => json_encode($payload),
    ]);
    curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
    return $code;
}
$from = $cfg['from_email'] ?? 'noreply@systemmindz.com';
$admin = $cfg['admin_email'] ?? 'sharanmneeli09@gmail.com';

$c = zepto($cfg, [
  'from' => ['address' => $from, 'name' => $name],
  'to' => [['email_address' => ['address' => $admin, 'name' => 'Sharan M Neeli']]],
  'reply_to' => [['address' => $email, 'name' => $name]],
  'subject' => "New Message from $name - Portfolio Contact",
  'htmlbody' => $adminHtml,
]);
if ($c < 200 || $c >= 300) { http_response_code(502); echo json_encode(['error' => 'Failed to send email to admin']); exit; }
zepto($cfg, [
  'from' => ['address' => $from, 'name' => 'Sharan M Neeli'],
  'to' => [['email_address' => ['address' => $email, 'name' => $name]]],
  'subject' => 'Thank You for Reaching Out! - SystemMindz',
  'htmlbody' => $userHtml,
]);
echo json_encode(['success' => true, 'message' => 'Emails sent successfully']);
