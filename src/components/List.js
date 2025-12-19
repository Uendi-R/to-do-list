import Item from "./Item";

export default function List({
  items,
  onDeleteItem,
  onToggleItem,
  onClearList,
}) {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          <Item
            item={item}
            onDeleteItem={onDeleteItem}
            onToggleItem={onToggleItem}
            key={item.id}
          />
        ))}
      </ul>
      <button className="clear" onClick={onClearList}>
        Clear list
      </button>
    </div>
  );
}
