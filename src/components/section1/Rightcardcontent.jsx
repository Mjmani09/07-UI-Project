import React from 'react'

const Rightcardcontent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between">
        <h2 className="bg-white rounded-full h-12 w-12 font-semibold flex justify-center items-center">
          {props.id+1}
        </h2>

        <div>
          <p className="mb-12 text-lg text-white leading-relaxed font-semibold">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure
            accusamus cupiditate voluptatibus mollitia alias tempora.
          </p>

          <div className="flex justify-between">
            <button style={{backgroundColor:props.color}}className="px-7 py-3  rounded-full text-lg text-white font-semibold">
              {props.tag}
            </button>

            <button className="px-3 py-1  rounded-full flex items-center gap-2 text-white">
              <i className="ri-arrow-right-line text-xl"></i>
            </button>
          </div>
          </div>
          </div>
  )
}

export default Rightcardcontent
