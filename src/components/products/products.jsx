import { useCallback, useRef, useState } from "react";
import "./products.scss";
import { img1, img2, img3, img4, img5, img6 } from "../../assets/images";
import productDetails from "../../data/productDetails";
import ProductModal from "../productModal/productModal";


function Products() {
    const [selectedProductId, setSelectedProductId] = useState(null);
    const triggerRef = useRef(null);

    const openModal = useCallback((productId, event) => {
        if (event && event.currentTarget) {
            triggerRef.current = event.currentTarget;
        }
        setSelectedProductId(productId);
    }, []);

    const closeModal = useCallback(() => {
        setSelectedProductId(null);
    }, []);

    const handleCardKeyDown = (productId, event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openModal(productId, event);
        }
    };

    const selectedProduct = selectedProductId
        ? productDetails[selectedProductId]
        : null;

    return(
        <section id="products" className="products_area">
             <div className="section_title">
                <span>Nossos Produtos</span>
                <div className="title_text">
                    <h1>Sabores que Contam Histórias</h1>
                    <p>Cada produto é criado com amor e dedicação, seguindo receitas passadas através de gerações</p>
                </div>
            </div>

            <div className="products_grid">
                <div
                    className="product_field"
                    role="button"
                    tabIndex={0}
                    aria-label="Ver detalhes de Mel Puro Silvestre"
                    onClick={(e) => openModal("mel-puro-silvestre", e)}
                    onKeyDown={(e) => handleCardKeyDown("mel-puro-silvestre", e)}
                >
                    <div className="product_img">
                        <img src={img1} alt="Pote de Mel Puro Silvestre artesanal" loading="lazy" decoding="async" />
                        <div className="img_buttons">
                            <button
                                type="button"
                                className="see_button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    openModal("mel-puro-silvestre", e);
                                }}
                            >
                                <i className="bi bi-eye" aria-hidden="true"></i>Ver
                            </button>
                            <button
                                type="button"
                                className="buy_button"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <i className="bi bi-cart" aria-hidden="true"></i>Adicionar
                            </button>
                        </div>
                    </div>
                    <div className="product_text">
                        <div className="product_price">
                            <div className="price">
                                <strong>Mel Puro Silvestre</strong>
                                <span>R$ 45,00</span>
                            </div>
                            <p>Mel orgânico coletado de flores silvestres, rico em nutrientes e sabor autêntico</p>
                        </div>
                        <button
                            type="button"
                            className="details_button"
                            onClick={(e) => {
                                e.stopPropagation();
                                openModal("mel-puro-silvestre", e);
                            }}
                        >
                            Ver Detalhes <i className="bi bi-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
                <div
                    className="product_field"
                    role="button"
                    tabIndex={0}
                    aria-label="Ver detalhes de Geleias Artesanais"
                    onClick={(e) => openModal("geleias-artesanais", e)}
                    onKeyDown={(e) => handleCardKeyDown("geleias-artesanais", e)}
                >
                    <div className="product_img">
                        <img src={img2} alt="Potes de Geleias Artesanais de frutas naturais" loading="lazy" decoding="async" />
                        <div className="img_buttons">
                            <button
                                type="button"
                                className="see_button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    openModal("geleias-artesanais", e);
                                }}
                            >
                                <i className="bi bi-eye" aria-hidden="true"></i>Ver
                            </button>
                            <button
                                type="button"
                                className="buy_button"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <i className="bi bi-cart" aria-hidden="true"></i>Adicionar
                            </button>
                        </div>
                    </div>
                    <div className="product_text">
                        <div className="product_price">
                            <div className="price">
                                <strong>Geleias Artesanais</strong>
                                <span>R$ 32,00</span>
                            </div>
                            <p>Sabores tradicionais como morango, damasco e frutas vermelhas, com baixo açúcar</p>
                        </div>
                        <button
                            type="button"
                            className="details_button"
                            onClick={(e) => {
                                e.stopPropagation();
                                openModal("geleias-artesanais", e);
                            }}
                        >
                            Ver Detalhes <i className="bi bi-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
                <div
                    className="product_field"
                    role="button"
                    tabIndex={0}
                    aria-label="Ver detalhes de Mel com Própolis"
                    onClick={(e) => openModal("mel-com-propolis", e)}
                    onKeyDown={(e) => handleCardKeyDown("mel-com-propolis", e)}
                >
                    <div className="product_img">
                        <img src={img3} alt="Pote de Mel com Própolis puro" loading="lazy" decoding="async" />
                        <div className="img_buttons">
                            <button
                                type="button"
                                className="see_button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    openModal("mel-com-propolis", e);
                                }}
                            >
                                <i className="bi bi-eye" aria-hidden="true"></i>Ver
                            </button>
                            <button
                                type="button"
                                className="buy_button"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <i className="bi bi-cart" aria-hidden="true"></i>Adicionar
                            </button>
                        </div>
                    </div>
                    <div className="product_text">
                        <div className="product_price">
                            <div className="price">
                                <strong>Mel com Própolis</strong>
                                <span>R$ 58,00</span>
                            </div>
                            <p>Combinação poderosa de mel puro com própolis, ideal para fortalecer a imunidade</p>
                        </div>
                        <button
                            type="button"
                            className="details_button"
                            onClick={(e) => {
                                e.stopPropagation();
                                openModal("mel-com-propolis", e);
                            }}
                        >
                            Ver Detalhes <i className="bi bi-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
                <div
                    className="product_field"
                    role="button"
                    tabIndex={0}
                    aria-label="Ver detalhes de Conservas Naturais"
                    onClick={(e) => openModal("conservas-naturais", e)}
                    onKeyDown={(e) => handleCardKeyDown("conservas-naturais", e)}
                >
                    <div className="product_img">
                        <img src={img4} alt="Potes de Conservas Naturais em mel e vinagre artesanal" loading="lazy" decoding="async" />
                        <div className="img_buttons">
                            <button
                                type="button"
                                className="see_button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    openModal("conservas-naturais", e);
                                }}
                            >
                                <i className="bi bi-eye" aria-hidden="true"></i>Ver
                            </button>
                            <button
                                type="button"
                                className="buy_button"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <i className="bi bi-cart" aria-hidden="true"></i>Adicionar
                            </button>
                        </div>
                    </div>
                    <div className="product_text">
                        <div className="product_price">
                            <div className="price">
                                <strong>Conservas Naturais</strong>
                                <span>R$ 38,00</span>
                            </div>
                            <p>Cebolas, pimentas e vegetais conservados em mel e vinagre artesanal</p>
                        </div>
                        <button
                            type="button"
                            className="details_button"
                            onClick={(e) => {
                                e.stopPropagation();
                                openModal("conservas-naturais", e);
                            }}
                        >
                            Ver Detalhes <i className="bi bi-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
                <div
                    className="product_field"
                    role="button"
                    tabIndex={0}
                    aria-label="Ver detalhes de Mel com Infusões"
                    onClick={(e) => openModal("mel-com-infusoes", e)}
                    onKeyDown={(e) => handleCardKeyDown("mel-com-infusoes", e)}
                >
                    <div className="product_img">
                        <img src={img5} alt="Mel com Infusões de lavanda, gengibre e canela" loading="lazy" decoding="async" />
                        <div className="img_buttons">
                            <button
                                type="button"
                                className="see_button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    openModal("mel-com-infusoes", e);
                                }}
                            >
                                <i className="bi bi-eye" aria-hidden="true"></i>Ver
                            </button>
                            <button
                                type="button"
                                className="buy_button"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <i className="bi bi-cart" aria-hidden="true"></i>Adicionar
                            </button>
                        </div>
                    </div>
                    <div className="product_text">
                        <div className="product_price">
                            <div className="price">
                                <strong>Mel com Infusões</strong>
                                <span>R$ 52,00</span>
                            </div>
                            <p>Lavanda, gengibre, canela - sabores únicos para experiências especiais</p>
                        </div>
                        <button
                            type="button"
                            className="details_button"
                            onClick={(e) => {
                                e.stopPropagation();
                                openModal("mel-com-infusoes", e);
                            }}
                        >
                            Ver Detalhes <i className="bi bi-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
                <div
                    className="product_field"
                    role="button"
                    tabIndex={0}
                    aria-label="Ver detalhes de Kits Presenteáveis"
                    onClick={(e) => openModal("kits-presenteaveis", e)}
                    onKeyDown={(e) => handleCardKeyDown("kits-presenteaveis", e)}
                >
                    <div className="product_img">
                        <img src={img6} alt="Kits Presenteáveis com seleção premium de mel e geleias" loading="lazy" decoding="async" />
                        <div className="img_buttons">
                            <button
                                type="button"
                                className="see_button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    openModal("kits-presenteaveis", e);
                                }}
                            >
                                <i className="bi bi-eye" aria-hidden="true"></i>Ver
                            </button>
                            <button
                                type="button"
                                className="buy_button"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <i className="bi bi-cart" aria-hidden="true"></i>Adicionar
                            </button>
                        </div>
                    </div>
                    <div className="product_text">
                        <div className="product_price">
                            <div className="price">
                                <strong>Kits Presenteáveis</strong>
                                <span>R$ 120,00</span>
                            </div>
                            <p>Caixas especiais com seleção premium de mel e geleias, perfeitas para presente</p>
                        </div>
                        <button
                            type="button"
                            className="details_button"
                            onClick={(e) => {
                                e.stopPropagation();
                                openModal("kits-presenteaveis", e);
                            }}
                        >
                            Ver Detalhes <i className="bi bi-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </div>

            <button className="see_products">Ver Todos os Produtos <i className="bi bi-arrow-right" aria-hidden="true"></i></button>

            <ProductModal
                product={selectedProduct}
                onClose={closeModal}
                triggerRef={triggerRef}
            />
        </section>
    )
}

export default Products;
