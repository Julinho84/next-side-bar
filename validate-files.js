const fsValid = require('fs');
const fs = require('fs/promises');
const path = require('path');

// Path to the category.json file

async function validateCategoryFile() {
    
    console.log('Ini: Validating category.json...');
    const pathImages = process.env.PATH_IMAGES_BUILD || '';
    const categoryFilePath = path.join(process.cwd(), 'load', 'category.json');
    console.log('Start: read category.json...');
    let newCatogories = [];
    try {
    
        const data = await fs.readFile(categoryFilePath, 'utf8')

        // Parse the JSON data
        const categories = JSON.parse(data);
        const categoriesArray =  categories.map((category, _index) => {
                if(category.imageUrl){
                    const urlImagePath = category.imageUrl;
                    const fullPath = path.join(`${process.cwd()}${pathImages}`, urlImagePath);
                    
                    if (!fsValid.existsSync(fullPath)) {
                        console.warn(`\nChange for category: ${category.name}, imageUrl: ${urlImagePath}`);
                        console.warn(`\n[✘] File does not exist: ${urlImagePath}`);
                        category.imageUrl = '' ; 
                    }
                }
                return category
            });
        newCatogories = categoriesArray.filter((category) => category.imageUrl !== ''); // Filter out empty paths
        // Iterate over each product
    } catch (parseError) {
        throw parseError; // Rethrow the error to be caught in the outer catch block
    } finally {
        console.log('Fin: read category.json...');
    }

    console.log('Start: write category.json...');

    try {
        await  fs.writeFile(categoryFilePath, JSON.stringify(newCatogories, null, 2));
    } catch (writeErr) {
        console.error('Error writing updated category.json:', writeErr); 
    } finally {
        console.log('End: write category.json...');
    }
}

async function validateContactFile() {
    
    console.log('Ini: Validating contact.json...');
    const pathImages = process.env.PATH_IMAGES_BUILD || '';
    const contactFilePath = path.join(process.cwd(), 'load', 'contactData.json');
    console.log('Start: read contactData.json...');
    let contact = {};
    try {
    
        const data = await fs.readFile(contactFilePath, 'utf8')

        // Parse the JSON data
        contact = JSON.parse(data);

        if(contact.aboutUs.imageUrl){
            const urlImagePath = contact.aboutUs.imageUrl;
            const fullPath = path.join(`${process.cwd()}${pathImages}`, urlImagePath);
            
            if (!fsValid.existsSync(fullPath)) {
                console.warn(`\nChange for aboutUs: ${contact.aboutUs.title}, imageUrl: ${urlImagePath}`);
                console.warn(`\n[✘] File does not exist: ${urlImagePath}`);
                contact.aboutUs.imageUrl = 'not-found/image-not-found.png' ; // Keep the original path if the file exists
            }
        }

        if (Array.isArray(contact.announcement)) {

            const newDataPathImages = contact.announcement.map((imagePath) => {
                // Resolve the full path to the image
                const fullPath = path.join(`${process.cwd()}${pathImages}`, imagePath);

                // Check if the file exists
                if (fsValid.existsSync(fullPath)) {
                    return imagePath; // Keep the original path if the file exists
                } else {
                    console.warn(`\nChange for announcement: ${contact.shopping}, pathimages: ${imagePath}`);
                    console.warn(`\n[✘] File does not exist: ${imagePath}`);
                    return ''; // Replace with fallback path
                }
            });
            contact.announcement = newDataPathImages.filter((imagePath) => imagePath !== ''); // Filter out empty paths
        }

        // Iterate over each product
    } catch (parseError) {
        throw parseError; // Rethrow the error to be caught in the outer catch block
    } finally {
        console.log('Fin: read contactData.json...');
    }

    console.log('Start: write contactData.json...');

    try {
        await  fs.writeFile(contactFilePath, JSON.stringify(contact, null, 2));
    } catch (writeErr) {
        console.error('Error writing updated contactData.json:', writeErr); 
    } finally {
        console.log('End: write contactData.json...');
    }
}

async function validateProductFile() {
    
        console.log('Ini: Validating product.json...');
        const pathImages = process.env.PATH_IMAGES_BUILD || '';
        const productFilePath = path.join(process.cwd(), 'load', 'product.json');
        let produtsNew = [];
        console.log('Start: read product.json...');
        try {
        
            const data = await fs.readFile(productFilePath, 'utf8')

            // Parse the JSON data
            const products = JSON.parse(data);

            // Iterate over each product
            produtsNew = products.map((product, _index) => {
                // Check if the product has a pathimages key
                if (Array.isArray(product.pathimages)) {
                    const newDataPathImages = product.pathimages.map((imagePath) => {
                    // Resolve the full path to the image
                    const fullPath = path.join(`${process.cwd()}${pathImages}`, imagePath);

                    // Check if the file exists
                    if (fsValid.existsSync(fullPath)) {
                        return imagePath; // Keep the original path if the file exists
                    } else {
                        console.warn(`\nChange for product: ${product.name}, pathimages: ${imagePath}`);
                        console.warn(`\n[✘] File does not exist: ${imagePath}`);
                        return ''; // Replace with fallback path
                    }
                    });
                    product.pathimages = newDataPathImages.filter((imagePath) => imagePath !== ''); // Filter out empty paths
                } else {
                    console.warn(`  No pathimages found for product: ${product.name}`);
                }

                const urlImagePath = product.urlImage;
                const fullPath = path.join(`${process.cwd()}${pathImages}`, urlImagePath);
                
                if (!fsValid.existsSync(fullPath)) {
                    console.warn(`\nChange for product: ${product.name}, urlImage: ${urlImagePath}`);
                    console.warn(`\n[✘] File does not exist: ${urlImagePath}`);
                    product.urlImage = 'not-found/image-not-found.png' ; // Keep the original path if the file exists
                }

                return product;
            });
        } catch (parseError) {
            throw parseError; // Rethrow the error to be caught in the outer catch block
        } finally {
            console.log('Fin: read product.json...');
        }

    console.log('Start: write product.json...');
    
    try {
        await  fs.writeFile(productFilePath, JSON.stringify(produtsNew, null, 2));
    } catch (writeErr) {
        console.error('Error writing updated product.json:', writeErr); 
    } finally {
        console.log('End: write product.json...');
    }
}

console.log('Start: Validating ...');
( async () => { 
    await validateContactFile();
    await validateCategoryFile();
    await validateProductFile();
})();
