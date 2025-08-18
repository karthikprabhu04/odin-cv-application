export function General({label, value, onChange, type="text"}) {  
  return (
    <div style={{marginBottom: '10px'}}>
      <label>
        {label}:{" "}
        {type === "textarea" ? (
          <textarea value={value} onChange={e => onChange(e.target.value)}/>
        ) : (
          <input type={type} value={value} onChange={e => onChange(e.target.value)}/>
        )}
      </label>
    </div>
  )
}