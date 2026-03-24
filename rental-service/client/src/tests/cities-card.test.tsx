import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CitiesCard } from '../components/cities-card/cities-card';
import { AppRoute } from '../const';

describe('CitiesCard', () => {
  const baseProps = {
    id: 'offer-1',
    title: 'Beautiful apartment',
    type: 'apartment',
    price: 123,
    isPremium: false,
    previewImage: 'https://example.com/image.jpg',
    rating: 4.5,
  };

  const renderCard = (props = baseProps) => render(
    <MemoryRouter>
      <CitiesCard {...props} />
    </MemoryRouter>
  );

  it('заголовок объявления отображается на карточке', () => {
    renderCard();

    expect(screen.getByText(baseProps.title)).toBeInTheDocument();
  });

  it('цена объявления присутствует в разметке', () => {
    renderCard();

    expect(screen.getByText(`€${baseProps.price}`)).toBeInTheDocument();
  });

  it('метка "Premium" отображается когда isPremium = true', () => {
    renderCard({ ...baseProps, isPremium: true });

    expect(screen.getByText(/premium/i)).toBeInTheDocument();
  });

  it('метка "Premium" отсутствует когда isPremium = false', () => {
    renderCard({ ...baseProps, isPremium: false });

    expect(screen.queryByText(/premium/i)).not.toBeInTheDocument();
  });

  it('ссылка на страницу объявления содержит id в href (/offer/id)', () => {
    renderCard();

    const link = screen.getByRole('link', { name: baseProps.title });
    expect(link).toHaveAttribute('href', `${AppRoute.Offer}/${baseProps.id}`);
  });
});

