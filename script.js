document.addEventListener('DOMContentLoaded', function() {
   const form = document.getElementById('studentForm');
   form.addEventListener('submit', function(e) {
       e.preventDefault();
       const formData = {
            studentID: document.getElementById('studentID').value,
            fullname: document.getElementById('fullname').value,
            email: document.getElementById('email').value,
            department: document.getElementById('department').value
       };
       
       if (validateForm(formData)) {
            displayResult(formData, 'success');
            sendToBackend(formData);
       } else {
            displayResult(null, 'error');
       }
   });
});
 
function validateForm(data) {
   const studentIDPattern = /^\d{10}$/;
   if (!studentIDPattern.test(data.studentID)) {
       alert('รหัสนักศึกษาต้องเป็นตัวเลข 10 หลัก');
       return false;
   }
   const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   if (!emailPattern.test(data.email)) {
       alert('รูปแบบอีเมลไม่ถูกต้อง');
       return false;
   }
   return true;
}
 
function displayResult(data, status) {
   const resultDiv = document.getElementById('result');
   if (status === 'success') {
       resultDiv.className = 'success';
       resultDiv.innerHTML = `
            <h3>✅ ลงทะเบียนสำเร็จ!</h3>
            <p><strong>รหัส:</strong> ${data.studentID}</p>
            <p><strong>ชื่อ:</strong> ${data.fullname}</p>
            <p><strong>อีเมล:</strong> ${data.email}</p>
            <p><strong>สาขา:</strong> ${getDepartmentName(data.department)}</p>
       `;
   } else {
       resultDiv.className = 'error';
       resultDiv.innerHTML = '<h3>❌ เกิดข้อผิดพลาด กรุณาตรวจสอบข้อมูล</h3>';
   }
}
 
function getDepartmentName(code) {
   const departments = { 'computer': 'คอมพิวเตอร์', 'business': 'บริหารธุรกิจ', 'accounting': 'การบัญชี' };
   return departments[code] || code;
}
 
function sendToBackend(data) {
   const formData = new FormData();
   formData.append('studentID', data.studentID);
   formData.append('fullname', data.fullname);
   formData.append('email', data.email);
   formData.append('department', data.department);
   
   fetch('register.php', {
       method: 'POST',
       body: formData
   })
   .then(response => response.json())
   .then(result => {
       if (result.status === 'success') {
            alert('✅ บันทึกข้อมูลลงเซิร์ฟเวอร์สำเร็จ!');
       } else {
            alert('❌ เกิดข้อผิดพลาด: ' + result.message);
       }
   })
   .catch(error => {
       console.error('Error:', error);
       alert('❌ ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้');
   });
}