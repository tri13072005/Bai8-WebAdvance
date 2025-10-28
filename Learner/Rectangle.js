function perimeter (length, width) {
    return new Promise((resolve, reject) => {
        if (typeof length !== 'number' || typeof width !== 'number') {
            reject ('Both argumnet must be numbers');
        } else {
            const peri = (length + width) * 2;
            resolve(peri);
        }
    });
}

function area (length, width) {
    return new Promise((resolve, reject) => {
        if (typeof length !== 'number' || typeof width !== 'number') {
            reject ('Both argumnet must be numbers');
        } else {
            const are = length * width;
            resolve(are);
        }
    });
}


perimeter(length, width)
    .then (peri => {
        console.log('Perimeter of rectangle with Length', length, 'and Width', width, 'is:', peri);
    })
    .catch (error => {
        console.error(error);
    });

area(length, width)
    .then (are => {
        console.log('Area of rectangle with Length', length, 'and Width', width, 'is:', are);
    })
    .catch (error => {
        console.error(error);
    });