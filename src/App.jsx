import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import './App.css';

export default function App() {
  return (
    <div className="page">
      <header className="page__header">
        <h1>Каталог товаров</h1>
      </header>
      <main className="page__main">
        <ProductForm />
        <ProductList />
      </main>
    </div>
  );
}