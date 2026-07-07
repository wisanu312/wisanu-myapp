<?php
header('Content-Type: application/json; charset=utf-8');
error_reporting(E_ALL);
ini_set('display_errors', 1);
 
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
   $studentID = isset($_POST['studentID']) ? trim($_POST['studentID']) : '';
   $fullname = isset($_POST['fullname']) ? trim($_POST['fullname']) : '';
   $email = isset($_POST['email']) ? trim($_POST['email']) : '';
   $department = isset($_POST['department']) ? trim($_POST['department']) : '';
   
   if (empty($studentID) || empty($fullname) || empty($email) || empty($department)) {
       echo json_encode(['status' => 'error', 'message' => 'กรุณากรอกข้อมูลให้ครบถ้วน']);
       exit;
   }
   
   if (!preg_match('/^\d{10}$/', $studentID)) {
       echo json_encode(['status' => 'error', 'message' => 'รหัสนักศึกษาต้องเป็นตัวเลข 10 หลัก']);
       exit;
   }
   
   if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
       echo json_encode(['status' => 'error', 'message' => 'รูปแบบอีเมลไม่ถูกต้อง']);
       exit;
   }
   
   $studentID = htmlspecialchars($studentID, ENT_QUOTES, 'UTF-8');
   $fullname = htmlspecialchars($fullname, ENT_QUOTES, 'UTF-8');
   $email = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
   $department = htmlspecialchars($department, ENT_QUOTES, 'UTF-8');
   
   $data = [
       'studentID' => $studentID,
       'fullname' => $fullname,
       'email' => $email,
       'department' => $department,
       'timestamp' => date('Y-m-d H:i:s')
   ];
   
   $filename = 'students.txt';
   $line = implode('|', $data) . "\n";
   file_put_contents($filename, $line, FILE_APPEND);
   
   echo json_encode(['status' => 'success', 'message' => 'ลงทะเบียนสำเร็จ', 'data' => $data]);
} else {
   echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
}
?>