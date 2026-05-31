export default function BlobMini({ size = 44 }) {
  const bodyW = Math.round(size * 0.92)
  const bodyH = Math.round(size * 0.82)
  const eyeSocket = Math.max(7, Math.round(size * 0.2))
  const eye = Math.max(4, Math.round(size * 0.11))
  const glint = Math.max(2, Math.round(size * 0.04))
  const tentacleW = Math.max(5, Math.round(size * 0.18))
  const tentacleH = Math.max(5, Math.round(size * 0.15))

  return (
    <div
      aria-hidden="true"
      style={{
        width: size,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        filter: 'drop-shadow(0 5px 10px rgba(200,60,60,0.2))',
      }}
    >
      <div
        style={{
          width: bodyW,
          height: bodyH,
          background: 'linear-gradient(180deg, #f08888 0%, #e05555 100%)',
          borderRadius: '50% 50% 42% 42% / 58% 58% 0 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: Math.max(6, Math.round(size * 0.12)),
          boxShadow: 'inset 0 -4px 9px rgba(0,0,0,0.12), inset 0 3px 7px rgba(255,180,180,0.35)',
        }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            style={{
              width: eyeSocket,
              height: eyeSocket,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.92)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.18)',
            }}
          >
            <span
              style={{
                width: eye,
                height: eye,
                borderRadius: '50%',
                background: '#1a0a0a',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'flex-end',
              }}
            >
              <span
                style={{
                  width: glint,
                  height: glint,
                  borderRadius: '50%',
                  background: '#fff',
                  marginTop: 1,
                  marginRight: 1,
                }}
              />
            </span>
          </span>
        ))}
      </div>
      <div style={{ width: bodyW, marginTop: -2, display: 'flex', justifyContent: 'space-between' }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            style={{
              width: tentacleW,
              height: i % 2 === 0 ? tentacleH : tentacleH + 2,
              borderRadius: '0 0 4px 4px',
              background: 'linear-gradient(#cd5252 0%, #c84444)',
            }}
          />
        ))}
      </div>
    </div>
  )
}
