import { useState } from "react";
import Display from "./components/Display";
import Button from "./components/Button";
import './App.css'

function App() {
    const [current, setCurrent] = useState('0')
    const [previous, setPrevious] = useState(null)
    const [operator, setOperator] = useState(null)

    const handleNumber = (num) => {
        if (current === '0') {
            setCurrent(num)

        } else {
            setCurrent(current + num)
        }
    }

    const handleDecimal = () => {
        if (!current.includes('.')) {
            setCurrent(current + '.')
        }
    }

    const handleOperator = (op) => {
        setPrevious(current)
        setOperator(op)
        setCurrent('0')
    }

    const handleEquals = () => {
        if (!operator || !previous) return
        let result
        const prev = parseFloat(previous)
        const curr = parseFloat(current)

        if (operator === '+') result = prev + curr
        else if (operator === '-') result = prev - curr
        else if (operator === '*') result = prev * curr
        else if (operator === '/') {
            if (curr === 0) {
                result = 'error'
            } else {
                result = prev / curr
            }
        }
        setCurrent(result.toString())
        setPrevious(null)
        setOperator(null)
    }
    const handleClear = () => {
        setCurrent('0')
        setPrevious(null)
        setOperator(null)

    }
    const handlePlusMinus = () => {
        if (current !== '0') {
            setCurrent((parseFloat(current) * -1).toString())

        }
    }
    const handlePercent = () => {
        setCurrent((parseFloat(current) / 100).toString())
    }

    return (


        <div style={{
            borderRadius:'2%',
            padding: '20px',
            maxWidth: '400px',
            margin: '40px auto',
            backgroundColor: '#000000',
            color:'#ffffff'
        }}>

            
            <h1 style={{ textAlign: '-khtml-right', marginBottom: '10px' }}>CASIO</h1>

            
            <Display value={current} />

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '10px',
                marginTop: '20px'
            }}>


                <Button value="AC" onClick={handleClear} gray />
                <Button value="+/-" onClick={handlePlusMinus} gray />
                <Button value="%" onClick={handlePercent} gray />
                <Button value="/" onClick={() => handleOperator('/')} orange />

                <Button value="7" onClick={() => handleNumber('7')} />
                <Button value="8" onClick={() => handleNumber('8')} />
                <Button value="9" onClick={() => handleNumber('9')} />
                <Button value="x" onClick={() => handleOperator('*')} orange />


                <Button value="4" onClick={() => handleNumber('4')} />
                <Button value="5" onClick={() => handleNumber('5')} />
                <Button value="6" onClick={() => handleNumber('6')} />
                <Button value="-" onClick={() => handleOperator('-')} orange />

                <Button value="1" onClick={() => handleNumber('1')} />
                <Button value="2" onClick={() => handleNumber('2')} />
                <Button value="3" onClick={() => handleNumber('3')} />
                <Button value="+" onClick={() => handleOperator('+')} orange style={{ gridRow: 'span 2', height: '100%' }} />

                <Button value="0" onClick={() => handleNumber('0')} />
                <Button value="." onClick={handleDecimal} />
                <Button value="=" onClick={handleEquals} />
            </div>
        </div>
    
    )
};
export default App;
