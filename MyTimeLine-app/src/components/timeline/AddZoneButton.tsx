import React, { useState } from 'react';
import { useTimelineStore } from '../../stores';
import { COLORS } from '../../utils';
import { ColorPalette } from '../ui/ColorPalette';

export const AddZoneButton: React.FC = () => {
  const { addZone } = useTimelineStore();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [color, setColor] = useState(COLORS[0].value);
  const [notes, setNotes] = useState('');

  const handleAdd = () => {
    if (!title.trim()) {
      alert('Введите название события');
      return;
    }
    if (startTime >= endTime) {
      alert('Время окончания должно быть позже времени начала');
      return;
    }

    addZone({
      id: Date.now().toString(),
      title,
      startTime,
      endTime,
      color,
      notes,
    });

    setTitle('');
    setStartTime('09:00');
    setEndTime('10:00');
    setColor(COLORS[0].value);
    setNotes('');
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button onClick={() => setIsOpen(true)} className="add-zone-btn" aria-label="Добавить событие">
        <span className="add-zone-icon">+</span>
        <span className="add-zone-text">Добавить событие</span>
      </button>
    );
  }

  return (
    <div className="modal-backdrop" onClick={() => setIsOpen(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="zone-header">
          <h3 className="zone-title">Новая временная зона</h3>
          <button onClick={() => setIsOpen(false)} className="close-btn" aria-label="Закрыть">
            ×
          </button>
        </div>

        <div className="edit-form">
          <div className="form-group">
            <label className="form-label">Название</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Название события"
              className="form-input"
              autoFocus
            />
          </div>

          <div className="time-row">
            <div className="form-group">
              <label className="form-label">Начало</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Конец</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Цвет</label>
            <ColorPalette
              colors={COLORS}
              selectedColor={color}
              onColorSelect={setColor}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Заметки (необязательно)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Добавьте описание или заметки..."
              rows={4}
              className="form-textarea"
            />
          </div>

          <div className="button-row">
            <button onClick={handleAdd} className="btn btn-primary">
              Добавить
            </button>
            <button onClick={() => setIsOpen(false)} className="btn btn-secondary">
              Отмена
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
