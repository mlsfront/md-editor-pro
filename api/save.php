<?php
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['content'])) {
    echo json_encode(['success' => false, 'message' => 'Nenhum conteúdo recebido']);
    exit;
}

$content = $data['content'];
$filename = '../storage/document_' . date('Y-m-d_H-i-s') . '.md';

if (file_put_contents($filename, $content)) {
    echo json_encode(['success' => true, 'message' => 'Arquivo salvo com sucesso', 'filename' => $filename]);
} else {
    echo json_encode(['success' => false, 'message' => 'Erro ao escrever arquivo no servidor']);
}
