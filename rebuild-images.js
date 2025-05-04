const fsValid = require('fs');
const fs = require('fs/promises');
const path = require('path');
const sharp = require('sharp');

// Path to the category.json file

async function rebuildCategoryImages() {
    
    console.log('Ini: Build images...');
    const pathImages = process.env.PATH_IMAGES_BUILD || '';
    console.log('Ini: load category.json...');
    const categoryFilePath = path.join(process.cwd(), 'load', 'category.json');
    console.log('Start: read category.json...');
    let newCatogories = [];
    try {
    
        const data = await fs.readFile(categoryFilePath, 'utf8')
        // Parse the JSON data
        newCatogories = JSON.parse(data);
        // Iterate over each product
    } catch (parseError) {
        throw parseError; // Rethrow the error to be caught in the outer catch block
    } finally {
        console.log('Fin: read category.json...');
    }

    console.log('Start: create images for category.json...');

    try {
        
        newCatogories.forEach(item => {

            const imageUrl = String(item.imageUrl).lastIndexOf('/') === -1 ? 
                                item.imageUrl : 
                                String(item.imageUrl).slice(String(item.imageUrl).lastIndexOf('/'),String(item.imageUrl).lastIndexOf('.'));
            const newPathImage = path.join(`${process.cwd()}${pathImages}categories/metadata`,`${imageUrl}.webp`);
            const imageFilePath = path.join(process.cwd(), `${pathImages}`, item.imageUrl);
            sharp(imageFilePath)
                .resize(200, 200)
                .webp({ quality: 80 })
                    .toFile(`${newPathImage}`, (err, info) => { 
                        if (err) {
                            console.error('Error creating image:', err);
                        } else {
                            console.log('Image created successfully:', info);
                        }
                    });
        });
    } catch (writeErr) {
        console.error('Error writing updated category.json:', writeErr); 
    } finally {
        console.log('End: write category.json...');
    }
}


console.log('Start: Build Images ...');
( async () => { 
    await rebuildCategoryImages();
})();
