export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        <em>Start adding some things to do</em>
      </p>
    );

  const numItems = items.length;
  const numDone = items.filter((item) => item.done).length;
  const percentage = Math.round((numDone / numItems) * 100);

  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "Yayy you did it all!"
          : `You have ${numItems} things to do, and you already done ${numDone} (${percentage}%)`}
      </em>
    </footer>
  );
}
