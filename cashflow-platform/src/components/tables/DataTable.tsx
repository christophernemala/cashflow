'use client';

import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  SortingState,
  ColumnDef,
} from '@tanstack/react-table';
import { useState } from 'react';
import { ChevronUp, ChevronDown, Search } from 'lucide-react';
import { Transaction } from '@/types';
import { formatCurrency, formatDate } from '@/utils/formatters';

interface DataTableProps {
  data: Transaction[];
  onExport?: (data: Transaction[]) => void;
}

export default function DataTable({ data, onExport }: DataTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  
  const columns: ColumnDef<Transaction>[] = [
    {
      accessorKey: 'date',
      header: 'Date',
      cell: ({ row }) => formatDate(row.original.date),
    },
    {
      accessorKey: 'entity',
      header: 'Entity',
    },
    {
      accessorKey: 'category',
      header: 'Category',
    },
    {
      accessorKey: 'customer',
      header: 'Customer',
    },
    {
      accessorKey: 'invoiceNumber',
      header: 'Invoice #',
    },
    {
      accessorKey: 'inflow',
      header: 'Inflow',
      cell: ({ row }) => (
        <span className="finance-number text-green-400">
          {row.original.inflow > 0 ? formatCurrency(row.original.inflow) : '-'}
        </span>
      ),
    },
    {
      accessorKey: 'outflow',
      header: 'Outflow',
      cell: ({ row }) => (
        <span className="finance-number text-red-400">
          {row.original.outflow > 0 ? formatCurrency(row.original.outflow) : '-'}
        </span>
      ),
    },
    {
      accessorKey: 'bankBalance',
      header: 'Balance',
      cell: ({ row }) => (
        <span className="finance-number text-gold-accent">
          {formatCurrency(row.original.bankBalance)}
        </span>
      ),
    },
    {
      accessorKey: 'currency',
      header: 'CCY',
    },
  ];
  
  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });
  
  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-light-surface/50" size={20} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-deep-navy border border-steel-blue/30 text-light-surface placeholder-light-surface/50 focus:border-gold-accent outline-none"
          />
        </div>
        {onExport && (
          <button
            className="btn-secondary py-3 px-6"
            onClick={() => onExport(data)}
          >
            Export Table
          </button>
        )}
      </div>
      
      {/* Table */}
      <div className="metallic-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-deep-navy/50 border-b border-steel-blue/30">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-6 py-4 text-left text-sm font-semibold text-light-surface/70 cursor-pointer hover:text-gold-accent transition-colors"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center gap-2">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {{
                          asc: <ChevronUp size={16} />,
                          desc: <ChevronDown size={16} />,
                        }[header.column.getIsSorted() as string] ?? null}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-steel-blue/10">
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-steel-blue/10 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-6 py-4 text-sm text-light-surface/80">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-steel-blue/30">
          <div className="text-sm text-light-surface/70">
            Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
            {Math.min(
              (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
              table.getFilteredRowModel().rows.length
            )}{' '}
            of {table.getFilteredRowModel().rows.length} transactions
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-4 py-2 rounded-lg glass hover:border-gold-accent/50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </button>
            <span className="px-4 py-2 text-sm text-light-surface">
              Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
            </span>
            <button
              className="px-4 py-2 rounded-lg glass hover:border-gold-accent/50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
