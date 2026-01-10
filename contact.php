<?php
// Simple contact endpoint
// NOTE: Update $to to your actual inbox address.

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
  exit;
}

// Support JSON or form POST
$raw = file_get_contents('php://input');
$data = [];
if (!empty($raw) && strpos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== false) {
  $data = json_decode($raw, true) ?: [];
}

$email = isset($data['email']) ? $data['email'] : ($_POST['email'] ?? '');
$email = filter_var($email, FILTER_SANITIZE_EMAIL);

if (!$email || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Invalid email']);
  exit;
}

require_once 'config.php';

$to = $CONTACT_EMAIL; // recipient address
$subject = $CONTACT_SUBJECT;
$message = "New contact request from: {$email}\n" .
           'Time: ' . date('c') . "\n" .
           'Page: ' . ($_SERVER['HTTP_REFERER'] ?? 'unknown');

$headers = [];
$headers[] = 'From: Flowdesk <no-reply@' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . '>';
$headers[] = 'Reply-To: ' . $email;
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';

$sent = @mail($to, $subject, $message, implode("\r\n", $headers));

if ($sent) {
  echo json_encode(['ok' => true]);
} else {
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => 'Mail delivery failed']);
}


