// Sử dụng Promise để xử lý dữ liệu trả về từ một API
function getUser() {
    return new Promise((resolve) => {
        fetch('https://68d39c74214be68f8c667b92.mockapi.io/api/v1/School')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })

            .then(data => {
                resolve(data);
            })

            .catch(error => {
                reject(error);
            });
    });
}


// Sử lý kết quả của Promise

getUser() 
    .then(data => {
        // for (let index = 0; index < data.length; index++) {
        //     const element = user[index];
        // }
        // console.log('Danh sach nguoi dung: ', users[1].username);

        console.log('Danh sach nguoi dung: ', data);
        console.log('Tong so nguoi dung: ', data.length);
    })

    .catch(error => {
        console.error('Co loi xay ra:', error);
    })