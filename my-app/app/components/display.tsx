type Props = {
  expression: string;
  value: string;
};
export default function Display({ expression, value }: Props) {
  return (
    <div>

      <div
        style={{
          border: "1px solid black",
          padding: 6,
          marginBottom: 5,
          minHeight: 20,
          fontSize: 14,
          textAlign: "right",
          color: "#555",
        }}
      >
        {expression || " "}
      </div>

      <div
        style={{
          border: "1px solid black",
          padding: 10,
          minHeight: 30,
          fontSize: 20,
          textAlign: "right",
          fontWeight: "bold",
        }}
      >
        {value || "0"}
      </div>
    </div>
  );
}
