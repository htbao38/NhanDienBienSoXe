document.addEventListener('DOMContentLoaded', () => {
    
    const fileInput = document.getElementById('file-input');
    const btnUpload = document.getElementById('btn-upload');
    const statusMsg = document.getElementById('status-msg');
    const resultImage = document.getElementById('result-image');

    btnUpload.addEventListener('click', async () => {
        const file = fileInput.files[0];
        if (!file) {
            statusMsg.textContent = 'Lỗi: Bạn chưa chọn file ảnh nào.';
            statusMsg.className = 'message error';
            return;
        }

        // Tạo FormData để gửi file
        const formData = new FormData();
        formData.append('file', file);

        // Vô hiệu hóa nút, hiển thị loading
        btnUpload.disabled = true;
        btnUpload.textContent = 'Đang xử lý...';
        statusMsg.textContent = 'Đang tải file lên và nhận diện...';
        statusMsg.className = 'message';
        resultImage.src = ""; // Xóa ảnh cũ

        try {
            const response = await fetch('/upload', {
                method: 'POST',
                body: formData 
                // Không cần 'Content-Type', trình duyệt tự thêm
            });

            const data = await response.json();

            if (response.ok) {
                statusMsg.textContent = data.message;
                statusMsg.className = 'message success';
                // Hiển thị ảnh kết quả
                resultImage.src = data.result_url; 
            } else {
                throw new Error(data.message);
            }

        } catch (error) {
            statusMsg.textContent = `Lỗi: ${error.message}`;
            statusMsg.className = 'message error';
        } finally {
            // Bật lại nút
            btnUpload.disabled = false;
            btnUpload.textContent = 'Bắt đầu Xử lý';
        }
    });
});