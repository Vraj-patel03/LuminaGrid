export const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");

export async function fetchProducts() {
  const response = await fetch(`${apiBaseUrl}/api/v1/products/`);
  if (!response.ok) {
    throw new Error(`The product service returned HTTP ${response.status}.`);
  }

  const payload = await response.json();
  if (!payload || !Array.isArray(payload.results)) {
    throw new Error("The product service returned an invalid response.");
  }

  return payload.results.map((product) => {
    if (
      typeof product.slug !== "string"
      || typeof product.name !== "string"
      || typeof product.category !== "string"
      || typeof product.description !== "string"
    ) {
      throw new Error("The product service returned a product with missing required fields.");
    }

    const imageUrl = typeof product.image_url === "string" ? product.image_url : "";

    return {
      id: product.id,
      slug: product.slug,
      category: product.category.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
      title: product.name,
      description: product.description,
      image: imageUrl,
      alt: imageUrl ? `${product.name} LED display` : "",
      specifications: product.specifications ?? {},
      isDemo: false,
    };
  });
}

export async function fetchFeaturedProducts(category = "") {
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  const response = await fetch(`${apiBaseUrl}/api/v1/products/featured/${query}`);
  if (!response.ok) {
    throw new Error(`The featured product service returned HTTP ${response.status}.`);
  }

  const payload = await response.json();
  if (!payload || !Array.isArray(payload.results)) {
    throw new Error("The featured product service returned an invalid response.");
  }

  return payload.results.map((product) => {
    if (
      typeof product.slug !== "string"
      || typeof product.name !== "string"
      || typeof product.category !== "string"
      || typeof product.description !== "string"
    ) {
      throw new Error("The featured product service returned a product with missing required fields.");
    }

    const imageUrl = typeof product.image_url === "string" ? product.image_url : "";

    return {
      slug: product.slug,
      category: product.category,
      title: product.name,
      description: product.description,
      image: imageUrl,
      alt: imageUrl ? `${product.name} LED display` : "",
      specifications: product.specifications ?? {},
    };
  });
}
