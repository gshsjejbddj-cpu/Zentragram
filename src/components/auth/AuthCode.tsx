{step === 'profile' && (
        <div style={{ maxWidth: 340, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 8px' }}>Добро пожаловать в Zentragram!</h2>
          <p style={{ color: subText, fontSize: 14, textAlign: 'center', margin: '0 0 20px' }}>
            Укажите ваше имя и фамилию. Бонус при регистрации: <b>+1 000 ⭐ Звёзд Zentragram</b>!
          </p>

          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Имя (обязательно)"
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: 12,
              border: 1px solid ${subText},
              background: 'transparent',
              color: text,
              fontSize: 16,
              marginBottom: 12,
              boxSizing: 'border-box',
            }}
          />

          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Фамилия (необязательно)"
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: 12,
              border: 1px solid ${subText},
              background: 'transparent',
              color: text,
              fontSize: 16,
              marginBottom: 16,
              boxSizing: 'border-box',
            }}
          />

          {error && <div style={{ color: '#ff5c5c', fontSize: 13, marginBottom: 12 }}>{error}</div>}

          <button
            type="button"
            onClick={handleCreateProfile}
            disabled={loading}
            style={{
              width: '100%',
              padding: '15px',
              borderRadius: 12,
              border: 'none',
              background: accent,
              color: '#fff',
              fontSize: 16,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {loading ? 'Создаём профиль...' : 'Войти в Zentragram →'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Auth;
