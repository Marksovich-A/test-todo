function Filter({ filter, setFilter }) {
  return (
    <div>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">Hammasi</option>
        <option value="active">Bajarilmagan</option>
        <option value="completed">Bajarilgan</option>
      </select>
    </div>
  );
}

export default Filter;
