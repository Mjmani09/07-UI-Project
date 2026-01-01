import React from 'react';
import 'remixicon/fonts/remixicon.css';
import Rightcard from './Rightcard';

const RightContent = (props) => {
  console.log(props.users);
  
  return (
    <div  className='h-full shrink-0 w-5/4 p-6 flex flex-nowrap gap-10'>
      {props.users.map(function(elem,idx) {
        return <Rightcard key={idx}id={idx} color={elem.color} img={elem.img} tag={elem.tag}
         />;
      })}
    </div>
  );
};

export default RightContent;
