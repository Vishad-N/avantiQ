<?php
/* Demo request endpoint for shared PHP hosting. Confirms receipt only after the webhook has accepted it.
   Configure the webhook outside the web root: a file demo-config.php beside public_html containing
   <?php return 'https://your-endpoint.example/intake'; */
header('Content-Type: application/json');
header('Cache-Control: no-store');

function fail($error, $status) {
    http_response_code($status);
    echo json_encode(['error' => $error]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('Method not allowed.', 405);
$body = json_decode(file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($body)) fail('The request could not be read.', 400);

$data = [];
foreach (['name', 'email', 'company', 'role', 'area', 'description', 'page'] as $key) {
    $value = isset($body[$key]) && is_string($body[$key]) ? trim($body[$key]) : '';
    $max = $key === 'description' ? 1000 : 300;
    $data[$key] = preg_match('/^.{0,' . $max . '}/us', $value, $m) ? $m[0] : '';
}
foreach (['name', 'email', 'company', 'role', 'area'] as $key) {
    if ($data[$key] === '') fail('Please complete the required fields.', 400);
}
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) fail('Please enter a valid work email address.', 400);
if (!empty($body['website'])) fail('Your request could not be sent.', 400); // honeypot

$url = getenv('DEMO_WEBHOOK_URL');
$config = dirname(__DIR__, 2) . '/demo-config.php';
if (!$url && is_file($config)) $url = require $config;
if (!$url) fail('This form is not connected to a delivery service yet, so nothing was sent.', 503);

$data['submittedAt'] = gmdate('c');
$context = stream_context_create(['http' => [
    'method' => 'POST',
    'header' => "Content-Type: application/json\r\nAccept: application/json\r\n",
    'content' => json_encode($data),
    'timeout' => 10,
    'follow_location' => 0,
    'ignore_errors' => true,
]]);
$result = @file_get_contents($url, false, $context);
if ($result === false || !preg_match('#^HTTP/\S+ 2\d\d#', $http_response_header[0] ?? '')) {
    fail('Your request could not be sent. Please try again.', 502);
}
echo json_encode(['ok' => true]);
