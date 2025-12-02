import { useEffect, useState } from 'react'
import './ColorPicker.css'

function ColorPicker() {
  const [color, setColor] = useState('red')

  useEffect(() => {
    console.log('selected color:', color)
  }, [color])

  return (
    <div className='color'>
      <div className='color_box' style={{ backgroundColor: color }}></div>

      <div className='color_btns'>

        <button className='color_btn color_btn--red' onClick={() => setColor('red')}>red</button>

        <button className='color_btn color_btn--green' onClick={() => setColor('green')}>green</button>

        <button className='color_btn color_btn--blue' onClick={() => setColor('blue')}>blue</button>

      </div>
    </div>
  )
}

export default ColorPicker
