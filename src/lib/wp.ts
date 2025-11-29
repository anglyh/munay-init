import { fetchAPI } from './fetch.ts';

export interface Page {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
}

export interface MenuItem {
  label: string;
  uri: string;
}

export const navQuery = async () => {
  const siteNavQueryRes = await fetchAPI<MenuItem[]>(`
    query {
      menuItems {
        nodes {
          label
          uri
        }
      }
    }`)

  console.log(siteNavQueryRes)
}