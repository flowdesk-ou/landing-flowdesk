<?php
// Business-fit quiz lead handler
// Receives a JSON lead (name, email, company, phone, score, tier, answers)
// from sobivustest.html via fetch(), emails it, and returns JSON.

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'method_not_allowed']);
  exit;
}

require_once 'config.php';

// Read JSON body
$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'invalid_payload']);
  exit;
}

// Sanitize inputs
$name    = trim($data['name'] ?? '');
$email   = filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$company = trim($data['company'] ?? '');
$phone   = trim($data['phone'] ?? '');
$score   = (int)($data['score'] ?? 0);
$tierLbl = trim($data['tierLabel'] ?? ($data['tier'] ?? ''));
$lang    = ($data['lang'] ?? 'et') === 'en' ? 'en' : 'et';
$answers = is_array($data['answers'] ?? null) ? $data['answers'] : [];
$referer = $_SERVER['HTTP_REFERER'] ?? 'sobivustest';

// Validate required fields
if (!$name || !$email || !filter_var($email, FILTER_VALIDATE_EMAIL) || !$company) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'validation']);
  exit;
}

// Build email. Quiz leads go to the shared business inbox (not the
// personal $CONTACT_EMAIL that the main contact form uses).
$to      = 'info@flowdesk.ee';
$subject = "Sobivustest: {$score}% — {$tierLbl} ({$company})";

$body  = "Uus sobivustesti lead\n";
$body .= "======================\n\n";
$body .= "Skoor: {$score}% — {$tierLbl}\n";
$body .= "Keel: {$lang}\n\n";
$body .= "Nimi: {$name}\n";
$body .= "E-mail: {$email}\n";
$body .= "Ettevõte: {$company}\n";
if ($phone) $body .= "Telefon: {$phone}\n";
$body .= "\nVastused:\n";
foreach ($answers as $row) {
  $q = trim($row['question'] ?? '');
  $a = trim($row['answer'] ?? '');
  if ($q) $body .= "• {$q}\n   → {$a}\n";
}
$body .= "\n---\n";
$body .= "Aeg: " . date('d.m.Y H:i') . "\n";
$body .= "Leht: {$referer}\n";

$headers = [];
$headers[] = 'From: Flowdesk <no-reply@' . ($_SERVER['HTTP_HOST'] ?? 'flowdesk.ee') . '>';
$headers[] = 'Reply-To: ' . $email;
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

echo json_encode(['ok' => (bool)$sent]);
exit;
