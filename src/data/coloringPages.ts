export interface ColoringPage {
    id: string;
    title: string;
    description: string;
    slug: string;
    imageUrl: string;
    downloadUrl: string;
    category: string;
    subcategory?: string;
    tags: string[];
    difficulty: 'easy' | 'medium' | 'hard';
    ageGroup: string;
    featured?: boolean;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    imageUrl: string;
    subcategories: Subcategory[];
    featured?: boolean;
    metaTitle?: string;
    metaDescription?: string;
}

export interface Subcategory {
    id: string;
    name: string;
    slug: string;
    description: string;
    imageUrl: string;
    categorySlug: string;
    metaTitle?: string;
    metaDescription?: string;
}

// Sample data structure for categories and subcategories
export const categories: Category[] = [
    {
        id: 'unicorns',
        name: 'Unicorns',
        slug: 'unicorns',
        description: 'Magical unicorn coloring pages for kids and adults. Discover enchanting unicorn designs from simple to complex.',
        imageUrl: '/images/unicorns-category.jpg',
        featured: true,
        metaTitle: 'Free Unicorn Coloring Pages - Magical Designs for Kids & Adults',
        metaDescription: 'Download free unicorn coloring pages! Magical designs including unicorns cooking, playing sports, and more. Perfect for kids and adults.',
        subcategories: [
            {
                id: 'unicorns-cooking',
                name: 'Cooking',
                slug: 'cooking',
                description: 'Unicorns in the kitchen making magical treats and delicious food.',
                imageUrl: '/images/cooking-subcategory.jpg',
                categorySlug: 'unicorns'
            },
            {
                id: 'unicorns-football',
                name: 'Football',
                slug: 'football',
                description: 'Sporty unicorns playing football and other exciting sports.',
                imageUrl: '/images/football-subcategory.jpg',
                categorySlug: 'unicorns'
            },
            {
                id: 'unicorns-rainbow',
                name: 'Rainbow',
                slug: 'rainbow',
                description: 'Unicorns with beautiful rainbows and magical landscapes.',
                imageUrl: '/images/rainbow-subcategory.jpg',
                categorySlug: 'unicorns'
            },
            {
                id: 'unicorns-school',
                name: 'School',
                slug: 'school',
                description: 'Unicorns learning and having fun at school during summer holidays.',
                imageUrl: '/images/school-subcategory.jpg',
                categorySlug: 'unicorns'
            }
        ]
    },
    {
        id: 'animals',
        name: 'Animals',
        slug: 'animals',
        description: 'Amazing animal coloring pages featuring wild animals, pets, and farm animals.',
        imageUrl: '/images/animals-category.jpg',
        featured: true,
        metaTitle: 'Free Animal Coloring Pages - Wild, Farm & Pet Animals',
        metaDescription: 'Download free animal coloring pages! Lions, elephants, cats, dogs, farm animals and more. Perfect for animal lovers of all ages.',
        subcategories: [
            {
                id: 'wild-animals',
                name: 'Wild Animals',
                slug: 'wild-animals',
                description: 'Exciting wild animals including lions, tigers, elephants, and more.',
                imageUrl: '/images/wild-animals.jpg',
                categorySlug: 'animals',
                metaTitle: 'Free Wild Animal Coloring Pages - Lions, Tigers & More',
                metaDescription: 'Download free wild animal coloring pages! Lions, tigers, elephants, giraffes, and other safari animals.'
            },
            {
                id: 'farm-animals',
                name: 'Farm Animals',
                slug: 'farm-animals',
                description: 'Friendly farm animals like cows, pigs, chickens, and horses.',
                imageUrl: '/images/farm-animals.jpg',
                categorySlug: 'animals',
                metaTitle: 'Free Farm Animal Coloring Pages - Cows, Pigs & Chickens',
                metaDescription: 'Download free farm animal coloring pages! Cows, pigs, chickens, horses, and other barnyard friends.'
            },
            {
                id: 'pets',
                name: 'Pets',
                slug: 'pets',
                description: 'Beloved pets including cats, dogs, rabbits, and birds.',
                imageUrl: '/images/pets.jpg',
                categorySlug: 'animals',
                metaTitle: 'Free Pet Coloring Pages - Cats, Dogs & More',
                metaDescription: 'Download free pet coloring pages! Cute cats, dogs, rabbits, birds, and other beloved pets.'
            }
        ]
    },
    {
        id: 'dinosaurs',
        name: 'Dinosaurs',
        slug: 'dinosaurs',
        description: 'Prehistoric dinosaur coloring pages featuring T-Rex, Triceratops, and other ancient creatures.',
        imageUrl: '/images/dinosaurs-category.jpg',
        featured: true,
        metaTitle: 'Free Dinosaur Coloring Pages - T-Rex, Triceratops & More',
        metaDescription: 'Download free dinosaur coloring pages! T-Rex, Triceratops, Stegosaurus, and other prehistoric creatures for kids.',
        subcategories: [
            {
                id: 'carnivorous-dinosaurs',
                name: 'Carnivorous Dinosaurs',
                slug: 'carnivorous',
                description: 'Fierce meat-eating dinosaurs like T-Rex, Velociraptor, and Allosaurus.',
                imageUrl: '/images/carnivorous-dinosaurs.jpg',
                categorySlug: 'dinosaurs',
                metaTitle: 'Free Carnivorous Dinosaur Coloring Pages - T-Rex & More',
                metaDescription: 'Download free carnivorous dinosaur coloring pages! T-Rex, Velociraptor, Allosaurus, and other fierce predators.'
            },
            {
                id: 'herbivorous-dinosaurs',
                name: 'Herbivorous Dinosaurs',
                slug: 'herbivorous',
                description: 'Gentle plant-eating dinosaurs like Triceratops, Brontosaurus, and Stegosaurus.',
                imageUrl: '/images/herbivorous-dinosaurs.jpg',
                categorySlug: 'dinosaurs',
                metaTitle: 'Free Herbivorous Dinosaur Coloring Pages - Gentle Giants',
                metaDescription: 'Download free herbivorous dinosaur coloring pages! Triceratops, Brontosaurus, Stegosaurus, and other gentle dinosaurs.'
            }
        ]
    },
    {
        id: 'flowers',
        name: 'Flowers',
        slug: 'flowers',
        description: 'Beautiful flower coloring pages with roses, sunflowers, and garden blooms.',
        imageUrl: '/images/flowers-category.jpg',
        metaTitle: 'Free Flower Coloring Pages - Roses, Sunflowers & Garden Blooms',
        metaDescription: 'Download free flower coloring pages! Beautiful roses, sunflowers, tulips, and garden flowers for relaxing coloring.',
        subcategories: [
            {
                id: 'roses',
                name: 'Roses',
                slug: 'roses',
                description: 'Elegant rose designs from simple to intricate patterns.',
                imageUrl: '/images/roses.jpg',
                categorySlug: 'flowers',
                metaTitle: 'Free Rose Coloring Pages - Elegant Flower Designs',
                metaDescription: 'Download free rose coloring pages! Beautiful and elegant rose designs perfect for relaxation and creativity.'
            },
            {
                id: 'sunflowers',
                name: 'Sunflowers',
                slug: 'sunflowers',
                description: 'Bright and cheerful sunflower coloring pages.',
                imageUrl: '/images/sunflowers.jpg',
                categorySlug: 'flowers',
                metaTitle: 'Free Sunflower Coloring Pages - Bright & Cheerful',
                metaDescription: 'Download free sunflower coloring pages! Bright and cheerful sunflower designs to brighten your day.'
            }
        ]
    }
];

// Sample coloring pages data
export const coloringPages: ColoringPage[] = [
    // Unicorn pages
    {
        id: 'unicorn-chef-1',
        title: 'Unicorn Chef Making Cupcakes',
        description: 'A magical unicorn wearing a chef hat while decorating colorful cupcakes in a whimsical kitchen.',
        slug: 'unicorn-chef-making-cupcakes',
        imageUrl: '/images/unicorn-chef-making-cupcakes.jpg',
        downloadUrl: '/downloads/unicorn-chef-making-cupcakes.pdf',
        category: 'unicorns',
        subcategory: 'cooking',
        tags: ['unicorn', 'cooking', 'chef', 'cupcakes', 'kitchen', 'magical'],
        difficulty: 'medium',
        ageGroup: '5-12 years',
        featured: true
    },
    {
        id: 'unicorn-football-1',
        title: 'Unicorn Soccer Star',
        description: 'A sporty unicorn playing football with a rainbow mane flowing in the wind.',
        slug: 'unicorn-soccer-star',
        imageUrl: '/images/unicorn-soccer-star.jpg',
        downloadUrl: '/downloads/unicorn-soccer-star.pdf',
        category: 'unicorns',
        subcategory: 'football',
        tags: ['unicorn', 'football', 'soccer', 'sports', 'rainbow'],
        difficulty: 'easy',
        ageGroup: '4-10 years',
        featured: true
    },
    {
        id: 'rainbow-unicorn-1',
        title: 'Unicorn with Rainbow Bridge',
        description: 'A beautiful unicorn standing on a rainbow bridge surrounded by fluffy clouds.',
        slug: 'unicorn-rainbow-bridge',
        imageUrl: '/images/unicorn-rainbow-bridge.jpg',
        downloadUrl: '/downloads/unicorn-rainbow-bridge.pdf',
        category: 'unicorns',
        subcategory: 'rainbow',
        tags: ['unicorn', 'rainbow', 'clouds', 'bridge', 'magical', 'fantasy'],
        difficulty: 'medium',
        ageGroup: '6-14 years'
    },
    // Animal pages
    {
        id: 'lion-king-1',
        title: 'Majestic Lion',
        description: 'A powerful lion with a magnificent mane roaring in the African savanna.',
        slug: 'majestic-lion',
        imageUrl: '/images/majestic-lion.jpg',
        downloadUrl: '/downloads/majestic-lion.pdf',
        category: 'animals',
        subcategory: 'wild-animals',
        tags: ['lion', 'wild animals', 'africa', 'savanna', 'mane'],
        difficulty: 'hard',
        ageGroup: '8-16 years',
        featured: true
    },
    {
        id: 'cow-farm-1',
        title: 'Happy Farm Cow',
        description: 'A friendly cow grazing in a green meadow with flowers and a red barn in the background.',
        slug: 'happy-farm-cow',
        imageUrl: '/images/happy-farm-cow.jpg',
        downloadUrl: '/downloads/happy-farm-cow.pdf',
        category: 'animals',
        subcategory: 'farm-animals',
        tags: ['cow', 'farm animals', 'barn', 'meadow', 'flowers'],
        difficulty: 'easy',
        ageGroup: '3-8 years'
    },
    // Dinosaur pages
    {
        id: 'trex-1',
        title: 'Fierce T-Rex',
        description: 'A mighty Tyrannosaurus Rex roaming through a prehistoric jungle.',
        slug: 'fierce-trex',
        imageUrl: '/images/fierce-trex.jpg',
        downloadUrl: '/downloads/fierce-trex.pdf',
        category: 'dinosaurs',
        subcategory: 'carnivorous',
        tags: ['t-rex', 'dinosaur', 'carnivorous', 'prehistoric', 'jungle'],
        difficulty: 'medium',
        ageGroup: '5-12 years',
        featured: true
    },
    {
        id: 'triceratops-1',
        title: 'Gentle Triceratops',
        description: 'A peaceful Triceratops with three horns eating plants in a lush forest.',
        slug: 'gentle-triceratops',
        imageUrl: '/images/gentle-triceratops.jpg',
        downloadUrl: '/downloads/gentle-triceratops.pdf',
        category: 'dinosaurs',
        subcategory: 'herbivorous',
        tags: ['triceratops', 'dinosaur', 'herbivorous', 'horns', 'forest'],
        difficulty: 'medium',
        ageGroup: '4-10 years'
    },
    {
        id: 'unicorn-summer-school-1',
        title: 'Unicorn Summer School Adventure',
        description: 'A cheerful unicorn at school during summer holidays, reading books under a tree with backpack and school supplies.',
        slug: 'unicorn-summer-school-adventure',
        imageUrl: '/images/unicorn-summer-school-adventure.jpg',
        downloadUrl: '/downloads/unicorn-summer-school-adventure.pdf',
        category: 'unicorns',
        subcategory: 'school',
        tags: ['unicorn', 'school', 'summer', 'holiday', 'reading', 'books', 'education', 'learning'],
        difficulty: 'medium',
        ageGroup: '5-12 years',
        featured: true
    },
    {
        id: 'einhorn-schule-ausmalbild-im-freien-1',
        title: 'Einhorn Schule Ausmalbild im Freien',
        description: 'Ein magisches Einhorn beim Lernen im Freien - perfekt für kreative Schulkinder.',
        slug: 'einhorn-schule-ausmalbild-im-freien',
        imageUrl: '/images/coloring-pages/einhorn-schule-ausmalbild-im-freien.jpeg',
        downloadUrl: '/downloads/einhorn-schule-ausmalbild-im-freien.pdf',
        category: 'unicorns',
        subcategory: 'school',
        tags: ['unicorn', 'school', 'outdoor', 'learning', 'german', 'einhorn'],
        difficulty: 'medium',
        ageGroup: '5-12 years',
        featured: false
    }
];

// Helper functions
export function getCategoryBySlug(slug: string): Category | undefined {
    return categories.find(cat => cat.slug === slug);
}

export function getSubcategoryBySlug(categorySlug: string, subcategorySlug: string): Subcategory | undefined {
    const category = getCategoryBySlug(categorySlug);
    return category?.subcategories.find(sub => sub.slug === subcategorySlug);
}

export function getColoringPagesByCategory(categorySlug: string): ColoringPage[] {
    return coloringPages.filter(page => page.category === categorySlug);
}

export function getColoringPagesBySubcategory(categorySlug: string, subcategorySlug: string): ColoringPage[] {
    return coloringPages.filter(page =>
        page.category === categorySlug && page.subcategory === subcategorySlug
    );
}

export function getFeaturedColoringPages(): ColoringPage[] {
    return coloringPages.filter(page => page.featured);
}

export function getFeaturedCategories(): Category[] {
    return categories.filter(cat => cat.featured);
}
