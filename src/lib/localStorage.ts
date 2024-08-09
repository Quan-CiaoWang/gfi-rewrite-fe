const STORAGE_KEYS = "storage_keys";

export interface StoredContent {
  id: string;
  content?: string;
  timestamp?: number;
  title?: string;
  url?: string;
}

// Lấy danh sách các khóa lưu trữ
const getStorageKeys = (): Promise<string[]> => {
  return new Promise((resolve, reject) => {
    try {
      const keys = localStorage.getItem(STORAGE_KEYS);
      resolve(keys ? JSON.parse(keys) : []);
    } catch (error) {
      console.error("Error parsing storage keys:", error);
      reject([]);
    }
  });
};

// Cập nhật danh sách các khóa lưu trữ
const setStorageKeys = (keys: string[]): Promise<void> => {
  return new Promise((resolve, reject) => {
    try {
      localStorage.setItem(STORAGE_KEYS, JSON.stringify(keys));
      resolve();
    } catch (error) {
      console.error("Error setting storage keys:", error);
      reject(error);
    }
  });
};

// Lấy dữ liệu lưu trữ bằng khóa
export const getStoredData = (key: string): Promise<StoredContent | null> => {
  return new Promise((resolve, reject) => {
    try {
      const storedData = localStorage.getItem(key);
      resolve(storedData ? JSON.parse(storedData) : null);
    } catch (error) {
      console.error("Error parsing stored data:", error);
      reject(null);
    }
  });
};

// Lưu dữ liệu và cập nhật danh sách các khóa lưu trữ
export const setStoredData = (
  key: string,
  data: StoredContent
): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    try {
      const existingData: StoredContent | null = await getStoredData(key);

      const newData: StoredContent = {
        ...existingData,
        ...data,
      };

      localStorage.setItem(key, JSON.stringify(newData));

      const keys = await getStorageKeys();
      if (!keys.includes(key)) {
        keys.push(key);
        await setStorageKeys(keys);
      }
      resolve();
    } catch (error) {
      console.error("Error setting data to localStorage:", error);
      reject(error);
    }
  });
};

// Xóa dữ liệu và cập nhật danh sách các khóa lưu trữ
export const deleteStoredData = (key: string): Promise<boolean> => {
  return new Promise(async (resolve, reject) => {
    try {
      localStorage.removeItem(key);

      const keys = await getStorageKeys();
      const updatedKeys = keys.filter((k) => k !== key);
      await setStorageKeys(updatedKeys);

      resolve(true);
    } catch (error) {
      console.error("Error deleting data from localStorage:", error);
      reject(false);
    }
  });
};

// Lấy toàn bộ dữ liệu đã lưu trữ
export const getAllStoredData = (): Promise<StoredContent[]> => {
  return new Promise(async (resolve, reject) => {
    try {
      const keys = await getStorageKeys();
      const allData: StoredContent[] = [];

      for (const key of keys) {
        const data = await getStoredData(key);
        if (data) {
          allData.push(data);
        }
      }

      // Sắp xếp theo timestamp từ mới nhất đến cũ nhất
      allData.sort((a, b) => (b.timestamp ?? 0) - (a.timestamp ?? 0));
      resolve(allData);
    } catch (error) {
      console.error("Error getting all stored data:", error);
      reject([]);
    }
  });
};
