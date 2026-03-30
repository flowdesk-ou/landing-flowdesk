<?php
// Contact form handler
// Receives name, email, message via POST, sends email, redirects to success page.

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo 'Method not allowed';
  exit;
}

require_once 'config.php';

// Sanitize inputs
$name    = trim($_POST['name'] ?? '');
$email   = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$message = trim($_POST['message'] ?? '');
$referer = $_SERVER['HTTP_REFERER'] ?? 'direct';

// Validate required fields
if (!$name || !$email || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  // Redirect back with error
  $back = $referer ?: './index.html';
  header('Location: ' . $back);
  exit;
}

// Build email
$to      = $CONTACT_EMAIL;
$subject = $CONTACT_SUBJECT;

$body  = "Nimi: {$name}\n";
$body .= "E-mail: {$email}\n";
if ($message) {
  $body .= "Sõnum:\n{$message}\n";
}
$body .= "\n---\n";
$body .= "Aeg: " . date('d.m.Y H:i') . "\n";
$body .= "Leht: {$referer}\n";

$headers = [];
$headers[] = 'From: Flowdesk <no-reply@' . ($_SERVER['HTTP_HOST'] ?? 'flowdesk.ee') . '>';
$headers[] = 'Reply-To: ' . $email;
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';

@mail($to, $subject, $body, implode("\r\n", $headers));

// Always redirect to success page
header('Location: ./success.html');
exit;
