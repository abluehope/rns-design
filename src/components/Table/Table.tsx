import React, { useState } from "react";
import { Checkbox } from "../Checkbox";
import "./Table.css";

export interface TableColumn {
  /** 컬럼 고유 키 */
  key: string;
  /** 컬럼 헤더 텍스트 */
  header: string;
  /** 컬럼 너비 */
  width?: number | string;
  /** 정렬 가능 여부 */
  sortable?: boolean;
  /** 텍스트 정렬 */
  align?: "left" | "center" | "right";
  /** 셀 렌더 함수 */
  render?: (value: any, row: any, index: number) => React.ReactNode;
  /** 행 병합 수 */
  rowSpan?: (row: any, index: number) => number;
}

export interface TableProps {
  /** 테이블 컬럼 정의 */
  columns: TableColumn[];
  /** 테이블 데이터 */
  data: any[];
  /** 체크박스 표시 여부 */
  checkable?: boolean;
  /** 선택된 행 인덱스들 */
  selectedRows?: number[];
  /** 행 선택 핸들러 */
  onSelectionChange?: (selectedRows: number[]) => void;
  /** 정렬 핸들러 */
  onSort?: (column: string, direction: "asc" | "desc") => void;
  /** 행 클릭 핸들러 */
  onRowClick?: (row: any, index: number) => void;
  /** 테이블 높이 */
  height?: number | string;
  /** 스크롤 가능 여부 */
  scrollable?: boolean;
  /** 빈 데이터 메시지 */
  emptyMessage?: string;
  /** 테이블 클래스명 */
  className?: string;
}

/**
 * Table 컴포넌트
 *
 * 검색 및 조회 후 결과값을 보여주는 테이블 영역입니다.
 * 체크박스, 정렬, 행 병합 등의 기능을 지원합니다.
 */
export const Table: React.FC<TableProps> = ({
  columns,
  data,
  checkable = false,
  selectedRows = [],
  onSelectionChange,
  onSort,
  onRowClick,
  height,
  scrollable = true,
  emptyMessage = "데이터가 없습니다.",
  className = "",
}) => {
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  // 전체 선택/해제
  const handleSelectAll = (checked: boolean) => {
    if (onSelectionChange) {
      if (checked) {
        onSelectionChange(data.map((_, index) => index));
      } else {
        onSelectionChange([]);
      }
    }
  };

  // 개별 행 선택/해제
  const handleSelectRow = (index: number, checked: boolean) => {
    if (onSelectionChange) {
      if (checked) {
        onSelectionChange([...selectedRows, index]);
      } else {
        onSelectionChange(selectedRows.filter((i) => i !== index));
      }
    }
  };

  // 정렬 처리
  const handleSort = (column: TableColumn) => {
    if (!column.sortable) return;

    const newDirection =
      sortColumn === column.key && sortDirection === "asc" ? "desc" : "asc";
    
    setSortColumn(column.key);
    setSortDirection(newDirection);

    if (onSort) {
      onSort(column.key, newDirection);
    }
  };

  const allSelected = selectedRows.length === data.length && data.length > 0;
  const someSelected = selectedRows.length > 0 && selectedRows.length < data.length;

  const tableClasses = [
    "table-container",
    scrollable ? "table-container--scrollable" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={tableClasses} style={{ height }}>
      <table className="table">
        <thead className="table-header">
          <tr>
            {checkable && (
              <th className="table-th table-th--checkbox">
                <Checkbox
                  checked={allSelected}
                  onChange={handleSelectAll}
                  className={someSelected ? "checkbox-indeterminate" : ""}
                  label=""
                />
              </th>
            )}
            {columns.map((column) => (
              <th
                key={column.key}
                className={`table-th ${
                  column.sortable ? "table-th--sortable" : ""
                }`}
                style={{
                  width: column.width,
                  textAlign: column.align || "center",
                }}
                onClick={() => handleSort(column)}
              >
                <div className="table-th-content">
                  <span>{column.header}</span>
                  {column.sortable && (
                    <div className="table-sort-icon">
                      <div
                        className={`sort-arrow sort-arrow-up ${
                          sortColumn === column.key && sortDirection === "asc"
                            ? "sort-arrow--active"
                            : ""
                        }`}
                      />
                      <div
                        className={`sort-arrow sort-arrow-down ${
                          sortColumn === column.key && sortDirection === "desc"
                            ? "sort-arrow--active"
                            : ""
                        }`}
                      />
                    </div>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="table-body">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (checkable ? 1 : 0)}
                className="table-td table-td--empty"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`table-tr ${
                  selectedRows.includes(rowIndex) ? "table-tr--selected" : ""
                } ${onRowClick ? "table-tr--clickable" : ""}`}
                onClick={() => onRowClick?.(row, rowIndex)}
              >
                {checkable && (
                  <td className="table-td table-td--checkbox">
                    <Checkbox
                      checked={selectedRows.includes(rowIndex)}
                      onChange={(checked) => handleSelectRow(rowIndex, checked)}
                      label=""
                    />
                  </td>
                )}
                {columns.map((column) => {
                  const value = row[column.key];
                  const rowSpan = column.rowSpan
                    ? column.rowSpan(row, rowIndex)
                    : 1;

                  // rowSpan이 0이면 병합된 셀이므로 렌더링하지 않음
                  if (rowSpan === 0) return null;

                  return (
                    <td
                      key={column.key}
                      className="table-td"
                      style={{ textAlign: column.align || "center" }}
                      rowSpan={rowSpan}
                    >
                      {column.render
                        ? column.render(value, row, rowIndex)
                        : value}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

