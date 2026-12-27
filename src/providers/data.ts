import type {
  CrudFilter,
  CrudSort,
  DataProvider,
  LogicalFilter,
} from "@refinedev/core";
import { createSimpleRestDataProvider } from "@refinedev/rest/simple-rest";

import { MOCK_SUBJECTS } from "@/constants";
import type { Subject } from "@/types";
import { API_URL } from "./constants";

const { dataProvider: restDataProvider, kyInstance } =
  createSimpleRestDataProvider({
    apiURL: API_URL,
  });

const isLogicalFilter = (filter: CrudFilter): filter is LogicalFilter =>
  "field" in filter;

const matchesFilter = (subject: Subject, filter: LogicalFilter) => {
  const fieldValue = subject[filter.field as keyof Subject];
  const filterValue = filter.value;

  if (filter.operator === "eq") {
    return String(fieldValue) === String(filterValue);
  }

  if (filter.operator === "contains") {
    return String(fieldValue ?? "")
      .toLowerCase()
      .includes(String(filterValue ?? "").toLowerCase());
  }

  return true;
};

const sortSubjects = (subjects: Subject[], sorters?: CrudSort[]) => {
  if (!sorters?.length) {
    return subjects;
  }

  return [...subjects].sort((a, b) => {
    for (const sorter of sorters) {
      const left = a[sorter.field as keyof Subject];
      const right = b[sorter.field as keyof Subject];

      if (left === right) {
        continue;
      }

      const comparison = left! > right! ? 1 : -1;
      return sorter.order === "desc" ? -comparison : comparison;
    }

    return 0;
  });
};

export const dataProvider: DataProvider = {
  ...restDataProvider,
  getList: async (params) => {
    if (params.resource !== "subjects") {
      return restDataProvider.getList(params);
    }

    const filtered = MOCK_SUBJECTS.filter((subject) =>
      (params.filters ?? [])
        .filter(isLogicalFilter)
        .every((filter) => matchesFilter(subject, filter))
    );
    const sorted = sortSubjects(filtered, params.sorters);

    const currentPage = params.pagination?.currentPage ?? 1;
    const pageSize = params.pagination?.pageSize ?? sorted.length;
    const start = (currentPage - 1) * pageSize;
    const data =
      params.pagination?.mode === "off"
        ? sorted
        : sorted.slice(start, start + pageSize);

    return {
      data: data as never,
      total: sorted.length,
    };
  },
  getOne: async (params) => {
    if (params.resource !== "subjects") {
      return restDataProvider.getOne(params);
    }

    const subject = MOCK_SUBJECTS.find(
      (item) => String(item.id) === String(params.id)
    );

    if (!subject) {
      throw new Error(`Subject ${params.id} was not found`);
    }

    return { data: subject as never };
  },
};

export { kyInstance };
