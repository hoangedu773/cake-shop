# PowerShell Script to Copy and Organize Images
# Sweet Bakery - Intelligent Image Integration

Write-Host "🎨 Starting Intelligent Image Integration..." -ForegroundColor Cyan

# Create folder structure
Write-Host "`n📁 Creating folder structure..." -ForegroundColor Yellow
$folders = @(
    "public\images\products\cakes",
    "public\images\products\cupcakes", 
    "public\images\products\cookies",
    "public\images\products\breads",
    "public\images\categories",
    "public\images\hero",
    "public\images\about"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Force -Path $folder | Out-Null
    Write-Host "  ✓ Created $folder" -ForegroundColor Green
}

# Copy Hero & About images
Write-Host "`n🖼️  Copying Hero & About images..." -ForegroundColor Yellow
Copy-Item "assets\images\image013.jpg" "public\images\hero\hero-main.jpg"
Copy-Item "assets\images\image014.jpg" "public\images\about\about-story.jpg"
Write-Host "  ✓ Hero and About images copied" -ForegroundColor Green

# Copy Category images
Write-Host "`n📂 Copying Category images..." -ForegroundColor Yellow
Copy-Item "assets\images\image001.jpg" "public\images\categories\cakes-category.jpg"
Copy-Item "assets\images\image022.jpg" "public\images\categories\cupcakes-category.jpg"
Copy-Item "assets\images\image031.jpg" "public\images\categories\cookies-category.jpg"
Copy-Item "assets\images\image036.jpg" "public\images\categories\breads-category.jpg"
Write-Host "  ✓ Category images copied" -ForegroundColor Green

# Copy Product images - CAKES (images 1-20)
Write-Host "`n🍰 Copying Cake product images..." -ForegroundColor Yellow
$cakeImages = @(
    @{src="image001.jpg"; dest="chocolate-deluxe-1.jpg"},
    @{src="image002.jpg"; dest="tiramisu-classic-1.jpg"},
    @{src="image003.jpg"; dest="strawberry-entremet-1.jpg"},
    @{src="image004.jpg"; dest="red-velvet-luxury-1.jpg"},
    @{src="image005.jpg"; dest="passion-mousse-1.jpg"},
    @{src="image006.jpg"; dest="vanilla-cream-1.jpg"},
    @{src="image007.jpg"; dest="matcha-layer-1.jpg"},
    @{src="image008.jpg"; dest="coffee-opera-1.jpg"},
    @{src="image009.jpg"; dest="lemon-tart-1.jpg"},
    @{src="image010.jpg"; dest="black-forest-1.jpg"},
    @{src="image011.jpg"; dest="mango-mirror-1.jpg"},
    @{src="image012.jpg"; dest="raspberry-mousse-1.jpg"},
    @{src="image015.jpg"; dest="caramel-macchiato-1.jpg"},
    @{src="image016.jpg"; dest="blueberry-cheesecake-1.jpg"},
    @{src="image017.jpg"; dest="hazelnut-praline-1.jpg"},
    @{src="image018.jpg"; dest="rose-lychee-1.jpg"},
    @{src="image019.jpg"; dest="coconut-pandan-1.jpg"},
    @{src="image020.jpg"; dest="earl-grey-lavender-1.jpg"}
)

foreach ($img in $cakeImages) {
    Copy-Item "assets\images\$($img.src)" "public\images\products\cakes\$($img.dest)"
}
Write-Host "  ✓ Copied $($cakeImages.Count) cake images" -ForegroundColor Green

# Copy Product images - CUPCAKES (images 21-30)
Write-Host "`n🧁 Copying Cupcake product images..." -ForegroundColor Yellow
$cupcakeImages = @(
    @{src="image021.jpg"; dest="vanilla-cupcake-1.jpg"},
    @{src="image022.jpg"; dest="chocolate-cupcake-1.jpg"},
    @{src="image023.jpg"; dest="strawberry-cupcake-1.jpg"},
    @{src="image024.jpg"; dest="lemon-cupcake-1.jpg"},
    @{src="image025.jpg"; dest="red-velvet-cupcake-1.jpg"},
    @{src="image026.jpg"; dest="matcha-cupcake-1.jpg"},
    @{src="image027.jpg"; dest="cookies-cream-cupcake-1.jpg"},
    @{src="image028.jpg"; dest="salted-caramel-cupcake-1.jpg"},
    @{src="image029.jpg"; dest="mocha-cupcake-1.jpg"},
    @{src="image030.jpg"; dest="blueberry-cupcake-1.jpg"}
)

foreach ($img in $cupcakeImages) {
    Copy-Item "assets\images\$($img.src)" "public\images\products\cupcakes\$($img.dest)"
}
Write-Host "  ✓ Copied $($cupcakeImages.Count) cupcake images" -ForegroundColor Green

# Copy Product images - COOKIES (images 31-36)
Write-Host "`n🍪 Copying Cookie product images..." -ForegroundColor Yellow
$cookieImages = @(
    @{src="image031.jpg"; dest="chocolate-chip-cookie-1.jpg"},
    @{src="image032.jpg"; dest="macaron-assorted-1.jpg"},
    @{src="image033.jpg"; dest="oatmeal-raisin-cookie-1.jpg"},
    @{src="image034.jpg"; dest="double-chocolate-cookie-1.jpg"},
    @{src="image035.jpg"; dest="matcha-cookie-1.jpg"},
    @{src="image039.jpg"; dest="almond-biscotti-1.jpg"}
)

foreach ($img in $cookieImages) {
    Copy-Item "assets\images\$($img.src)" "public\images\products\cookies\$($img.dest)"
}
Write-Host "  ✓ Copied $($cookieImages.Count) cookie images" -ForegroundColor Green

# Copy Product images - BREADS (images 37-42)
Write-Host "`n🥖 Copying Bread product images..." -ForegroundColor Yellow
$breadImages = @(
    @{src="image036.jpg"; dest="croissant-butter-1.jpg"},
    @{src="image037.jpg"; dest="sourdough-artisan-1.jpg"},
    @{src="image038.jpg"; dest="baguette-french-1.jpg"},
    @{src="image040.jpg"; dest="cinnamon-roll-1.jpg"},
    @{src="image041.jpg"; dest="danish-pastry-1.jpg"},
    @{src="image042.jpg"; dest="pain-chocolat-1.jpg"}
)

foreach ($img in $breadImages) {
    Copy-Item "assets\images\$($img.src)" "public\images\products\breads\$($img.dest)"
}
Write-Host "  ✓ Copied $($breadImages.Count) bread images" -ForegroundColor Green

Write-Host "`n✅ Image integration complete!" -ForegroundColor Green
Write-Host "📊 Summary:" -ForegroundColor Cyan
Write-Host "   - Hero: 1 image" -ForegroundColor White
Write-Host "   - About: 1 image" -ForegroundColor White
Write-Host "   - Categories: 4 images" -ForegroundColor White
Write-Host "   - Cakes: $($cakeImages.Count) images" -ForegroundColor White
Write-Host "   - Cupcakes: $($cupcakeImages.Count) images" -ForegroundColor White
Write-Host "   - Cookies: $($cookieImages.Count) images" -ForegroundColor White
Write-Host "   - Breads: $($breadImages.Count) images" -ForegroundColor White
$total = 2 + 4 + $cakeImages.Count + $cupcakeImages.Count + $cookieImages.Count + $breadImages.Count
Write-Host "   - Total: $total images organized" -ForegroundColor White
