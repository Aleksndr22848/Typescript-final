import React, { useState } from 'react';
import api from '../services/api';
import './App.css';

const App: React.FC = () => {
  const [signName, setSignName] = useState<string>('');
  const [checkName, setCheckName] = useState<string>('');
  const [createName, setCreateName] = useState<string>('');
  const [createSurname, setCreateSurname] = useState<string>('');
  const [petIndex, setPetIndex] = useState<number>(0);
  const [petName, setPetName] = useState<string>('');
  const [colorsIndex, setColorsIndex] = useState<number>(0);
  const [colorsInput, setColorsInput] = useState<string>('');
  const [response, setResponse] = useState<{ type: string; data: any } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSign = async (): Promise<void> => {
    if (!signName.trim()) {
      setError('Пожалуйста, введите имя');
      return;
    }
    
    setLoading(true);
    try {
      const result = await api.sign(signName);
      setResponse({ type: 'success', data: result });
      setError(null);
      setSignName('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при выполнении запроса');
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCheck = async (): Promise<void> => {
    if (!checkName.trim()) {
      setError('Пожалуйста, введите имя');
      return;
    }
    
    setLoading(true);
    try {
      const result = await api.check(checkName);
      setResponse({ type: 'info', data: result });
      setError(null);
      setCheckName('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при выполнении запроса');
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (): Promise<void> => {
    if (!createName.trim()) {
      setError('Пожалуйста, введите имя');
      return;
    }
    if (!createSurname.trim()) {
      setError('Пожалуйста, введите фамилию');
      return;
    }
    
    setLoading(true);
    try {
      const result = await api.create(createName, createSurname);
      setResponse({ type: 'success', data: result });
      setError(null);
      setCreateName('');
      setCreateSurname('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при выполнении запроса');
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPet = async (): Promise<void> => {
    if (isNaN(petIndex)) {
      setError('Пожалуйста, введите корректный порядковый номер');
      return;
    }
    if (!petName.trim()) {
      setError('Пожалуйста, введите название животного');
      return;
    }
    
    setLoading(true);
    try {
      const result = await api.addPet(petIndex, petName);
      setResponse({ type: 'success', data: result });
      setError(null);
      setPetIndex(0);
      setPetName('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при выполнении запроса');
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  const handleAddColors = async (): Promise<void> => {
    if (isNaN(colorsIndex)) {
      setError('Пожалуйста, введите корректный порядковый номер');
      return;
    }
    if (!colorsInput.trim()) {
      setError('Пожалуйста, введите названия цветов');
      return;
    }
    
    const colorsArray = colorsInput.split(',').map(c => c.trim()).filter(c => c);
    if (colorsArray.length === 0) {
      setError('Пожалуйста, введите хотя бы один цвет');
      return;
    }
    
    setLoading(true);
    try {
      const result = await api.addColors(colorsIndex, colorsArray);
      setResponse({ type: 'success', data: result });
      setError(null);
      setColorsIndex(0);
      setColorsInput('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при выполнении запроса');
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1> User Management System</h1>
      
      {loading && <div className="loading">Загрузка...</div>}
      
      <div className="buttons-grid">
        <div className="card">
          <h3> /sign - Регистрация</h3>
          <div className="form-group">
            <label>Имя:</label>
            <input
              type="text"
              value={signName}
              onChange={(e) => setSignName(e.target.value)}
              placeholder="Введите ваше имя"
              disabled={loading}
            />
          </div>
          <button onClick={handleSign} disabled={loading}>Отправить</button>
        </div>

        <div className="card">
          <h3> /check - Проверка</h3>
          <div className="form-group">
            <label>Имя:</label>
            <input
              type="text"
              value={checkName}
              onChange={(e) => setCheckName(e.target.value)}
              placeholder="Введите имя для проверки"
              disabled={loading}
            />
          </div>
          <button onClick={handleCheck} disabled={loading}>Проверить</button>
        </div>

        <div className="card">
          <h3> /create - Создать/Обновить</h3>
          <div className="form-group">
            <label>Имя:</label>
            <input
              type="text"
              value={createName}
              onChange={(e) => setCreateName(e.target.value)}
              placeholder="Введите имя"
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>Фамилия:</label>
            <input
              type="text"
              value={createSurname}
              onChange={(e) => setCreateSurname(e.target.value)}
              placeholder="Введите фамилию"
              disabled={loading}
            />
          </div>
          <button onClick={handleCreate} disabled={loading}>Отправить</button>
        </div>

        <div className="card">
          <h3> /pet - Добавить питомца</h3>
          <div className="form-group">
            <label>Порядковый номер:</label>
            <input
              type="number"
              value={petIndex}
              onChange={(e) => setPetIndex(parseInt(e.target.value))}
              placeholder="Введите номер"
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>Название животного:</label>
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Например: Кот, Собака"
              disabled={loading}
            />
          </div>
          <button onClick={handleAddPet} disabled={loading}>Добавить</button>
        </div>

        <div className="card">
          <h3> /colors - Добавить цвета</h3>
          <div className="form-group">
            <label>Порядковый номер:</label>
            <input
              type="number"
              value={colorsIndex}
              onChange={(e) => setColorsIndex(parseInt(e.target.value))}
              placeholder="Введите номер"
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label>Цвета (через запятую):</label>
            <input
              type="text"
              value={colorsInput}
              onChange={(e) => setColorsInput(e.target.value)}
              placeholder="Например: Красный, Синий, Зеленый"
              disabled={loading}
            />
          </div>
          <button onClick={handleAddColors} disabled={loading}>Добавить</button>
        </div>
      </div>

      {(response || error) && (
        <div className="response-section">
          <h3> Ответ сервера:</h3>
          <div className={`response-content ${error ? 'error' : response?.type === 'success' ? 'success' : 'info'}`}>
            {error ? (
              <div> Ошибка: {error}</div>
            ) : response && (
              <pre>{JSON.stringify(response.data, null, 2)}</pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;