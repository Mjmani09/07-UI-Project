import React from 'react'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'

const App = () => {
  const users = [
    {
      img: "https://plus.unsplash.com/premium_photo-1661763066898-6aac7f3758ab?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "Lorem ipsum dolor sit amet.",
      color:'black',
      tag: "satisfied"
     
    },
    {
      img: "https://images.unsplash.com/photo-1675004865175-0ec18c11b1df?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "Lorem ipsum dolor sit amet.",
      color:'red',
      tag: "Underserved"
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661663144979-4a7c6d25c2c7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI0fHx8ZW58MHx8fHx8",
      intro: "Lorem ipsum dolor sit amet.",
       color:'gray',
      tag: "Underbanked"
    },
     {
      img:"https://plus.unsplash.com/premium_photo-1667516687862-c16fde6bb25b?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "Lorem ipsum dolor sit amet.",
       color:'orange',
      tag: "Undermarked"
    },
     {
      img:"https://plus.unsplash.com/premium_photo-1664297544636-f5dd2d1ddc80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "Lorem ipsum dolor sit amet.",
       color:'black',
      tag: "Undertaken"
    },
     {
      img:"https://plus.unsplash.com/premium_photo-1675008166610-deb4c5c62ddc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "Lorem ipsum dolor sit amet.",
       color:'orange',
      tag: "Underidden"
    }

  ];


  return (
    <div>
      <Section1 users={users} />
     
    </div>
  );
}

export default App;
