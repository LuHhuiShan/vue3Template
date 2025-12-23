import { get, post, put, del } from '@/http/request';

/**
 * @param query 词典管理
 * @returns
 */

export interface DictItem {
  id?: number;
  isDefault?: any;
  isSelectItem?: boolean;
  name?: string;
  remark?: string | null;
  selectItemTitle?: string;
  selectItemValue?: string;
  typeCode?: string;
  updateTime?: string;
  createTime?: string;
}

// 字典列表查询
export function getDictList(params?: DictItem) {
  return get<DictItem[]>('/sysDict/list', params);
}

// 修改更新字典
export function editDict(data: DictItem) {
  return put('/sysDict/update', data);
}

// 添加字典
export function addDict(data: DictItem) {
  return post('/sysDict/save', data);
}

// 删除字典
export function delDict(id: number) {
  return del(`/sysDict/delete/${id}`);
}

// 根据type查找字典
export function getDictType(type: string) {
  return get<DictItem[]>(`/sysDict/dict/${type}`);
}
