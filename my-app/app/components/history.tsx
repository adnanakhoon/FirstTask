type Props = {
  history: string[];
  onClear: () => void;
};

export default function History({ history, onClear }: Props) {
  return (
    <div>
      <h3>History</h3>

      {history.length === 0 && <p>No history yet</p>}

      <ul>
        {history.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      {history.length > 0 && (
        <button onClick={onClear}>Clear History</button>
      )}
    </div>
  );
}
