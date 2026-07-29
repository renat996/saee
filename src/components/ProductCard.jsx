import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteProduct } from '../api/products';

export default function ProductCard({ product }) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: () => deleteProduct(product.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  return (
    <div className="product-card">
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <strong>{product.price} ₽</strong>
      <button onClick={() => deleteMutation.mutate()}>
        {deleteMutation.isPending ? 'Удаление...' : 'Удалить'}
      </button>
    </div>
  );
}