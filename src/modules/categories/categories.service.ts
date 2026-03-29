import { Injectable } from '@nestjs/common';

export type CategoryItem = {
  slug: string;
  name: string;
};

@Injectable()
export class CategoriesService {
  private readonly categories: CategoryItem[] = [
    { slug: 'women-clothing', name: 'Женская одежда' },
    { slug: 'men-clothing', name: 'Мужская одежда' },
    { slug: 'kids-clothing', name: 'Детская одежда' },
    { slug: 'shoes', name: 'Обувь' },
    { slug: 'bags', name: 'Сумки' },
    { slug: 'accessories', name: 'Аксессуары' },
    { slug: 'beauty-cosmetics', name: 'Красота и косметика' },
    { slug: 'jewelry', name: 'Украшения' },
    { slug: 'sportswear', name: 'Спортивная одежда' },
    { slug: 'fabric-textile', name: 'Ткани и текстиль' },
  ];

  findAll() {
    return this.categories;
  }
}
