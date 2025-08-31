import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Color from '../HOC/Color';

// Đổi tên component function từ MyComponent thành Home
function Home() {
    const navigate = useNavigate();
    const location = useLocation();

    // Thay thế logic bằng hook useEffect để điều hướng
    useEffect(() => {
        // setTimeout(() => {
        //     navigate('/todo');
        // }, 3000);
    }, [navigate]);

    useEffect(() => {
        console.log(location);
    }, [location]);

    return <div>Hello from Home!</div>;
}

// Giờ bạn có thể export Home vì nó đã được định nghĩa
export default Color(Home);