import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-arrow.png'
import back_icon from '../../assets/back-arrow.jpg'
import user_1 from '../../assets/user-1.jpg'
import user_2 from '../../assets/user-2.jpg'
import user_3 from '../../assets/user-3.jpg'
import user_4 from '../../assets/user-4.jpg'

const Testimonials = () => {

    const slider = useRef();
    let tx = 0;
const slideForward = () => {
    if(tx > -50){
        tx -=25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;

}
const slideBackward = () => {
    if(tx < 0 ){
        tx += 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
}
  return (
    <div className='testimonials'>
      <img src={next_icon} alt="Next testimonial" className='next-btn' onClick={slideForward} />
      <img src={back_icon} alt="Previous testimonial" className='back-btn' onClick={slideBackward} />
      <div className='slider'>
        <ul ref={slider}>
            <li>
                <div className='slide'>
                    <div className='user-info'>
                        <img src={user_1} alt='' />
                        <div>
                            <h3>William Jackson</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>
                      “Choosing Edusity was one of the best decisions I’ve made. The curriculum
                      is comprehensive and the instructors are incredibly supportive. I’ve gained
                      valuable skills that I use every day in my career.”</p>
                </div>
            </li>
            <li>
                <div className='slide'>
                    <div className='user-info'>
                        <img src={user_2} alt='' />
                        <div>
                            <h3>Annie Han</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>
                      “Choosing Edusity was one of the best decisions I’ve made. The curriculum
                      is comprehensive and the instructors are incredibly supportive. I’ve gained
                      valuable skills that I use every day in my career.”</p>
                </div>
            </li>
            <li>
                <div className='slide'>
                    <div className='user-info'>
                        <img src={user_3} alt='' />
                        <div>
                            <h3>Prince Jenny</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>
                      “Choosing Edusity was one of the best decisions I’ve made. The curriculum
                      is comprehensive and the instructors are incredibly supportive. I’ve gained
                      valuable skills that I use every day in my career.”</p>
                </div>
            </li>
            <li>
                <div className='slide'>
                    <div className='user-info'>
                        <img src={user_4} alt='' />
                        <div>
                            <h3>Sunita William</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>
                      “Choosing Edusity was one of the best decisions I’ve made. The curriculum
                      is comprehensive and the instructors are incredibly supportive. I’ve gained
                      valuable skills that I use every day in my career.”</p>
                </div>
            </li>
        </ul>
        </div>
    </div>
  )
}

export default Testimonials
