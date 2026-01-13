type Props = {
  onClick: (value: string) => void;
};

const buttons = [
  "7", "8", "9", "/",
  "4", "5", "6", "*",
  "1", "2", "3", "-",
  "0", "+", "C", "=",
];

export default function Keypad({ onClick }: Props) {
  return (
    <div style={{ marginBottom: 20 }}>
      {buttons.map((btn) => (
        <button
          key={btn}
          onClick={() => onClick(btn)}
          style={{ margin: 5, padding: 10 }}
        >
          {btn}
        </button>
      ))}
    </div>
  );
}
