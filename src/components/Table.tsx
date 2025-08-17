import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

interface Column {
  id: string;
  label: string;
  minWidth?: number;
}

interface TableProps {
  columns: Column[];
  data: any[];
}

const CustomTable: React.FC<TableProps> = ({ columns, data }) => (
  <TableContainer>
    <Table stickyHeader aria-label="custom table">
      <TableHead>
        <TableRow>
          {columns.map((column) => (
            <TableCell key={column.id} style={{ minWidth: column.minWidth }}>
              {column.label}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((row, index) => (
          <TableRow hover role="checkbox" tabIndex={-1} key={index}>
            {columns.map((column) => {
              const value = row[column.id];
              return (
                <TableCell key={column.id}>
                  {value}
                </TableCell>
              );
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

export default CustomTable;