const buildCategoryTree = (categories) => {
    const map = new Map();
    const roots = [];

    for (const category of categories) {
        map.set(category.id, {
            ...category,
            children: [],
        });
    }

    for (const category of categories) {
        const current = map.get(category.id);

        if (category.parent_id === null) {
            roots.push(current);
        } else {
            const parent = map.get(category.parent_id);

            if (parent) {
                parent.children.push(current);
            }
        }
    }

    return roots;
};

export default buildCategoryTree;