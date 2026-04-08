// const Table = ({ columns, data, onEdit, onDelete, onRestore }) => {
//   return (
//     <table border="1" width="100%">
//       <thead>
//         <tr>
//           {columns.map((col, i) => (
//             <th key={i}>{col.toUpperCase()}</th>
//           ))}
//           <th>ACTIONS</th>
//         </tr>
//       </thead>

//       <tbody>
//         {data.map((row, i) => (
//           <tr key={i}>
//             {columns.map((col, j) => (
//               <td key={j}>{row[col]}</td>
//             ))}

//             <td>
//               {onEdit && <button onClick={() => onEdit(row)}>Edit</button>}
//               {onDelete && (
//                 <button onClick={() => onDelete(row.id)}>Delete</button>
//               )}
//               {onRestore && (
//                 <button onClick={() => onRestore(row.id)}>Restore</button>
//               )}
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// };

// export default Table;
const Table = ({ columns, data, onEdit, onDelete, onRestore }) => {
  // Ensure data is always an array
  const rows = Array.isArray(data) ? data : [];

  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          {columns.map((col, i) => (
            <th key={i}>{col.toUpperCase()}</th>
          ))}
          <th>ACTIONS</th>
        </tr>
      </thead>

      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {columns.map((col, j) => (
              <td key={j}>{row[col]}</td>
            ))}

            <td>
              {onEdit && <button onClick={() => onEdit(row)}>Edit</button>}
              {onDelete && (
                <button onClick={() => onDelete(row.id)}>Delete</button>
              )}
              {onRestore && (
                <button onClick={() => onRestore(row.id)}>Restore</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;