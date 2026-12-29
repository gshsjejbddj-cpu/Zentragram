padding: '15px 16px',
          borderRadius: 14,
          border: '1px solid #242f3d',
          background: '#17212b',
          color: '#fff',
          fontSize: 18,
          textAlign: 'center',
          letterSpacing: '4px',
          marginBottom: 12,
          boxSizing: 'border-box',
        }}
      />

      {error && (
        <div style={{ color: '#ff5c5c', fontSize: 14, marginBottom: 12 }}>{error}</div>
      )}

      <button
        type="button"
        onClick={handleLogin}
        disabled={loading}
        style={{
          width: '100%',
          maxWidth: 340,
          padding: '15px 20px',
          borderRadius: 14,
          border: 'none',
          background: '#242f3d',
          color: '#fff',
          fontWeight: 600,
          fontSize: 16,
          cursor: 'pointer',
        }}
      >
        {loading ? 'Проверка кода...' : 'Войти в Zentragram'}
      </button>
    </div>
  );
};

export default Auth;
