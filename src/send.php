<?php
// Booking form handler for PHP hosting (e.g. Hostinger). Emails each inquiry to Rean.
header('Content-Type: application/json; charset=utf-8');
$to = 'reanrahman@gmail.com';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }
if (!empty($_POST['company'])) { echo '{"ok":true}'; exit; } // spam trap
$f = fn($k) => trim(str_replace(["\r", "\n"], ' ', (string)($_POST[$k] ?? '')));
$name = $f('name'); $email = filter_var($f('email'), FILTER_VALIDATE_EMAIL);
if ($name === '' || !$email || $f('venues') === '' || $f('dates') === '') { http_response_code(422); echo '{"ok":false,"error":"missing"}'; exit; }
$body = "New booking inquiry from the website\n\n"
  . "Name: $name\nEmail: $email\nPhone: {$f('phone')}\nBooking: {$f('service')}\nVenue(s): {$f('venues')}\nDate(s): {$f('dates')}\n\n"
  . "About the event:\n" . trim((string)($_POST['about'] ?? '')) . "\n";
$host = preg_replace('/[^a-z0-9.-]/i', '', $_SERVER['HTTP_HOST'] ?? 'reanrahman.photography');
$headers = "From: Website <no-reply@$host>\r\nReply-To: $name <$email>\r\nContent-Type: text/plain; charset=utf-8";
$ok = mail($to, "Booking inquiry: $name", $body, $headers);
http_response_code($ok ? 200 : 500);
echo json_encode(['ok' => $ok]);
