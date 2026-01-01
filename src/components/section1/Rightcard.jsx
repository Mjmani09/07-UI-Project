import React from 'react';
import Rightcardcontent from './Rightcardcontent';

const RightCard = (props) => {
  return (
    <div className=" h-full  overflow-hidden relative w- rounded-3xl">
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt="work"
      />

      <Rightcardcontent color={props.color} id={props.id} tag={props.tag}/>
        
      
    </div>
  );
};

export default RightCard;
