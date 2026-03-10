import React from 'react';
import styles from './style.module.scss';

interface TableProps {
  headers: string[];
  data: (string | number)[][];
}

const WsTable: React.FC<TableProps> = ({ headers, data }) => {
  return (
    <table className={styles['ws-table']} style={{ width: '100%' }}>
      <thead>
        <tr>
          {headers.map((header, idx) => (
            <th key={idx}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx}>
            {row.map((cell, idx) =>
              cell !== 'No Cost EMI' ? (
                <td key={idx}>{cell}</td>
              ) : (
                <td key={idx} className={styles['noCost']}>
                  {cell}
                </td>
              )
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default WsTable;
