function Button({ value, onClick, gray, orange, style }) {
    return (<button
    onClick={onClick}
    style={{
        height: '70px',
        fontSize: '1.4rem',
        fontWeight: '500',
        border: 'none',
        borderRadius: '25px',
        backgroundColor: gray ? '#8f8f91' : orange ? '#f59e0b' : '#eeeeee',
        color: gray ? '#1f2937' : orange ? '#fff' : '#1f2937',
        cursor: 'pointer',
        ...style
    }}>
        {value}
    </button>)
}
export default Button;