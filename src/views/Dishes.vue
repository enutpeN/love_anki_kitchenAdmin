<template>
  <div v-if="isMobile" class="main-content-mobile">
    <!-- 移动端顶部工具栏（按需求暂时隐藏） -->
    <div v-if="false" class="mobile-toolbar">
      <el-button size="small" :type="mobileMode==='edit'?'primary':''" @click="mobileMode='edit'">
        <el-icon><Edit /></el-icon> 编辑
      </el-button>
      <el-button size="small" :type="mobileMode==='preview'?'primary':''" @click="mobileMode='preview'">
        <el-icon><View /></el-icon> 预览
      </el-button>
    </div>

    <!-- 编辑模式下的店铺形象 -->
    <div v-if="mobileMode==='edit'" class="shop-edit-mobile">
      <!-- 背景图片区域 -->
      <div class="profile-header">
        <img :src="shopInfo.background" class="profile-background-img" />
        <div class="profile-header-overlay">
          <el-button class="change-bg-btn" size="small" round @click.stop="changeBackground">
            更换背景 <el-icon><ArrowRight /></el-icon>
          </el-button>
        </div>
        <!-- 头像区域 -->
        <div class="avatar-container">
          <el-avatar :size="80" :src="shopInfo.logo" class="profile-avatar" />
          <div class="change-avatar-icon" @click.stop="changeAvatar">
            <el-icon><CameraFilled /></el-icon>
          </div>
        </div>
      </div>
      
      <!-- 店铺信息 -->
      <div class="shop-info">
        <h3 class="shop-name">
          <span>{{ shopInfo.name }}</span>
          <el-button
            v-if="mobileMode==='edit'"
            class="shop-name-edit-btn"
            type="primary"
            size="small"
            text
            @click.stop="openShopProfileEdit"
          >
            <el-icon><Edit /></el-icon>
          </el-button>
        </h3>
        <p class="shop-desc">{{ shopInfo.description || '点击编辑店铺简介' }}</p>
      </div>
      
      <!-- 图片轮播 -->
      <div class="carousel-section">
        <div class="section-header">
          <h4>店铺轮播图</h4>
          <el-button type="primary" size="small" text @click="addCarouselImage">
            <el-icon><Plus /></el-icon> 添加
          </el-button>
        </div>
        <div class="carousel-grid">
          <div v-for="(img, index) in shopInfo.carouselImages" :key="index" class="carousel-item">
            <img :src="getCarouselUrl(img)" class="carousel-img" />
            <div v-if="getCarouselCaption(img)" class="carousel-text">
              {{ getCarouselCaption(img) }}
            </div>
            <div class="carousel-item-actions">
              <el-button type="danger" size="small" circle @click.stop="removeCarouselImage(index)">
                <el-icon><Close /></el-icon>
              </el-button>
            </div>
          </div>
          <div v-if="shopInfo.carouselImages.length < 6" class="carousel-item add-item" @click="addCarouselImage">
            <el-icon><Plus /></el-icon>
            <span>添加图片</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 推荐菜品 - 横向滑动 -->
    <div class="recommend-mobile">
      <div class="recommend-header">
        <h3>推荐菜品</h3>
        <el-button type="primary" size="small" text @click="refreshDailyRecommend">
          <el-icon><Refresh /></el-icon>
        </el-button>
      </div>
      <div class="recommend-grid-mobile">
        <div v-for="(dish, index) in dailyRecommendDishes.slice(0, 4)" :key="dish._id || index" class="recommend-item">
          <el-avatar :size="50" :src="dish.image" shape="circle" />
          <span class="recommend-dish-name">{{ dish.name || `推荐 ${index + 1}` }}</span>
        </div>
        <div v-if="dailyRecommendDishes.length === 0" class="no-recommend">暂无推荐菜品</div>
      </div>
    </div>

    <!-- 分类/辣度/口味管理 - 三个卡片（保持一行：图标 + 标题 + 数量 + 编辑按钮） -->
    <div class="category-mobile">
      <div class="category-card" @click="openManageCategories">
        <div class="category-icon">
          <el-icon><Collection /></el-icon>
        </div>
        <div class="category-content">
          <h4>菜品分类</h4>
          <p>{{ categories.length }}个分类</p>
        </div>

      </div>

      <div class="category-card" @click="openManageSpiceLevels">
        <div class="category-icon spicy">
          <el-icon><HotWater /></el-icon>
        </div>
        <div class="category-content">
          <h4>辣度管理</h4>
          <p>{{ spiceLevels.length }}个辣度</p>
        </div>

      </div>

      <div class="category-card" @click="openManageFlavors">
        <div class="category-icon flavor">
          <el-icon><Sugar /></el-icon>
        </div>
        <div class="category-content">
          <h4>口味管理</h4>
          <p>{{ flavors.length }}个口味</p>
        </div>

      </div>
    </div>

    <!-- 菜品管理 -->
    <div class="dish-management-mobile">
      <div class="dish-toolbar-mobile">
        <!-- 导航条1：搜索 -->
        <div class="mobile-search-bar">
          <el-input
            v-model="searchForm.name"
            placeholder="搜索菜品"
            clearable
            class="search-input"
            @keyup.enter="searchDishes"
          >
            <template #suffix>
              <el-icon class="search-suffix-icon" @click="searchDishes"><Search /></el-icon>
            </template>
          </el-input>

        </div>

        <!-- 导航条2：分类/辣度/口味筛选 -->
        <div class="mobile-filter-bar">
          <el-button
            v-if="mobileMode==='edit'"
            class="add-dish-inline-btn"
            type="primary"
            size="small"
            @click="addDish"
          >
            <el-icon><Plus /></el-icon>
            新增
          </el-button>

          <el-select
            v-model="searchForm.category"
            placeholder="全部分类"
            clearable
            class="filter-select"
          >
            <el-option
              v-for="cat in categories"
              :key="cat.value"
              :label="cat.label"
              :value="cat.value"
            />
          </el-select>

          <el-select
            v-model="searchForm.spiceLevel"
            placeholder="全部辣度"
            clearable
            class="filter-select"
          >
            <el-option
              v-for="level in spiceLevels"
              :key="level.value"
              :label="level.label"
              :value="level.value"
            />
          </el-select>

          <el-select
            v-model="searchForm.flavor"
            placeholder="全部口味"
            clearable
            class="filter-select"
          >
            <el-option
              v-for="flavor in flavors"
              :key="flavor.value"
              :label="flavor.label"
              :value="flavor.value"
            />
          </el-select>
        </div>
      </div>
      
      <!-- 菜品网格 -->
      <div class="dish-grid-mobile">
        <div 
          v-for="dish in paginatedDishes" 
          :key="dish._id" 
          class="dish-card-mobile"
          :class="{ 'editable': mobileMode === 'edit' }"
          @click="mobileMode === 'edit' ? editDish(dish) : null"
        >
          <div class="dish-image">
            <img
              :src="dish.image || 'https://via.placeholder.com/600x600?text=%E8%8F%9C%E5%93%81%E5%9B%BE%E7%89%87'"
              :alt="dish.name"
              loading="lazy"
            />
            <div v-if="mobileMode === 'edit'" class="dish-edit-overlay">
              <el-icon><Edit /></el-icon>
            </div>
            <div class="dish-sales">
              <span>月售 {{ dish.monthlySales || 0 }} 份</span>
            </div>
          </div>
          <div class="dish-info">
            <h4 class="dish-name">{{ dish.name }}</h4>
            <p v-if="dish.description" class="dish-desc">{{ dish.description }}</p>
            <div class="dish-meta">
              <span class="dish-price">¥{{ dish.price }}</span>
              <div class="dish-tags">
                <el-tag 
                  v-if="dish.spiceLevel !== undefined" 
                  size="small" 
                  :type="getSpiceLevelTagType(dish.spiceLevel)"
                  class="spice-tag"
                >
                  {{ getSpiceLevelText(dish.spiceLevel) }}
                </el-tag>
                <el-tag 
                  v-if="dish.flavor" 
                  size="small" 
                  type="info"
                  class="flavor-tag"
                >
                  {{ getFlavorText(dish.flavor) }}
                </el-tag>
              </div>
            </div>
          </div>
        </div>
      </div>
      

      <!-- 分页 -->
      <div class="pagination-mobile">
        <el-pagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          :total="totalDishes"
          small
          layout="prev, pager, next"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </div>
  <div v-else class="dishes-glassmorphism">
    <!-- SVG 图标定义 -->
    <svg style="display: none;">
      <defs>
        <symbol id="icon-store" viewBox="0 0 24 24">
          <path d="M20 7h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v3H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM10 4h4v3h-4V4zm10 16H4V9h16v11z"/>
        </symbol>
        <symbol id="icon-dish" viewBox="0 0 24 24">
          <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/>
        </symbol>
        <symbol id="icon-chart" viewBox="0 0 24 24">
          <path d="M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z"/>
        </symbol>
        <symbol id="icon-star" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </symbol>
        <symbol id="icon-fire" viewBox="0 0 24 24">
          <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
        </symbol>
      </defs>
    </svg>

    <!-- 主容器 -->
    <div class="glass-container">
      <!-- 页面标题 -->
      <div class="page-header">
        <div class="page-title-wrapper">
          <h1 class="page-title">
            <svg class="icon-title"><use href="#icon-dish"/></svg>
            {{ t('dishes.title') }}
          </h1>
          <p class="page-subtitle">{{ t('dishes.subtitle') }}</p>
        </div>
      </div>
      
      <!-- 主内容区 -->
      <div class="main-content-grid-pc">
        <!-- 左侧侧边栏：快捷信息 -->
        <div class="sidebar-column">
          <!-- 店铺轮播 -->
          <div class="glass-card shop-card">
            <div class="card-header-modern">
              <h2 class="card-title">{{ t('dishes.shopImage') }}</h2>
              <button class="glass-btn-icon" @click="editShopInfo" aria-label="编辑店铺信息">
                <el-icon><Edit /></el-icon>
              </button>
            </div>
            <div class="shop-carousel-modern">
              <el-carousel height="180px" indicator-position="outside" arrow="always">
                <el-carousel-item v-for="(img, i) in shopInfo.carouselImages" :key="i">
                  <img
                    :src="getCarouselUrl(img)"
                    :alt="`轮播${i+1}`"
                    class="carousel-img"
                    @click.stop="openCarouselPreview(i)"
                    style="cursor: pointer;"
                  />
                  <div v-if="getCarouselCaption(img)" class="carousel-text-pc">
                    {{ getCarouselCaption(img) }}
                  </div>
                </el-carousel-item>
              </el-carousel>
            </div>

            <div class="shop-info-compact">
              <div class="shop-logo-wrap" @click="pickShopLogoPc" title="点击上传头像">
                <img :src="shopInfo.logo" alt="Logo" class="shop-logo-round" />
                <div class="shop-logo-mask">点击上传</div>
              </div>
              <div class="shop-text">
                <h3 class="shop-name-pc">{{ shopInfo.name || '未设置店铺名称' }}</h3>
                <p class="shop-address-pc">{{ shopInfo.address || '未设置地址' }}</p>
                <p class="shop-desc-pc">{{ shopInfo.description || '未设置简介' }}</p>
              </div>
            </div>

            <!-- PC端隐藏 input：用于头像/轮播上传 -->
            <input
              ref="pcLogoInputRef"
              class="hidden-file-input"
              type="file"
              accept="image/*"
              @change="onPcLogoChange"
            />
            <!-- 轮播图上传入口已移至“编辑店铺信息”弹窗内 -->
          </div>

          <!-- 每日推荐 -->
          <div class="glass-card recommend-card">
            <div class="card-header-modern">
              <h2 class="card-title">
                <svg class="icon-small"><use href="#icon-star"/></svg>
                {{ t('dishes.dailyRecommend') }}
              </h2>
              <button class="glass-btn-icon" @click="refreshDailyRecommend">
                <el-icon><Refresh /></el-icon>
              </button>
            </div>
            <div class="recommend-grid">
              <div v-for="(dish, i) in dailyRecommendDishes.slice(0,4)" :key="dish._id || i" class="recommend-item">
                <img :src="dish.image" :alt="dish.name || `推荐${i+1}`"/>
                <div class="recommend-overlay">
                  <span class="recommend-badge">{{ dish.name || (t('dishes.recommend') + ' ' + (i+1)) }}</span>
                </div>
              </div>
              <div v-if="dailyRecommendDishes.length === 0" class="no-recommend">暂无推荐菜品</div>
            </div>
          </div>
        </div>

        <!-- 主要内容区：菜品管理 -->
        <div class="main-column">
          <!-- 管理模块组 -->
          <div class="management-modules">
            <!-- 菜品分类 -->
            <div class="glass-card module-card">
              <div class="module-header">
                <h3 class="module-title">
                  <span class="module-icon">📋</span>
                  {{ t('dishes.dishCategory') }}
                </h3>
                <button class="settings-icon" @click="openManageCategories">
                  <span>⚙️</span>
                </button>
              </div>
              <div class="module-tags">
                <span v-for="cat in categories.slice(0, 5)" :key="cat._id" 
                  class="module-tag" 
                  @click="filterByCategory(cat.value)">
                  {{ cat.label }}
                </span>
                <span v-if="categories.length > 5" class="module-tag more">
                  +{{ categories.length - 5 }}
                </span>
              </div>
            </div>

            <!-- 辣度管理 -->
            <div class="glass-card module-card">
              <div class="module-header">
                <h3 class="module-title">
                  <span class="module-icon">🌶️</span>
                  {{ t('dishes.spiceLevelManage') }}
                </h3>
                <button class="settings-icon" @click="openManageSpiceLevels">
                  <span>⚙️</span>
                </button>
              </div>
              <div class="module-tags">
                <span v-for="level in spiceLevels" :key="level._id" 
                  class="module-tag" :class="`spice-${level.value}`">
                  {{ level.label }}
                </span>
              </div>
            </div>

            <!-- 口味管理 -->
            <div class="glass-card module-card">
              <div class="module-header">
                <h3 class="module-title">
                  <span class="module-icon">🍽️</span>
                  {{ t('dishes.flavorManage') }}
                </h3>
                <button class="settings-icon" @click="openManageFlavors">
                  <span>⚙️</span>
                </button>
              </div>
              <div class="module-tags">
                <span v-for="flavor in flavors" :key="flavor._id" 
                  class="module-tag flavor">
                  {{ flavor.label }}
                </span>
              </div>
            </div>
          </div>

          <!-- 搜索栏 -->
          <div class="glass-card search-card">
            <div class="search-grid">
              <input v-model="searchForm.name" type="text" 
                :placeholder="t('dishes.searchPlaceholder')" class="glass-input"/>
              <select v-model="searchForm.category" class="glass-select">
                <option value="">{{ t('dishes.allCategories') }}</option>
                <option v-for="cat in categories" :key="cat.value" :value="cat.value">
                  {{ cat.label }}
                </option>
              </select>
              <select v-model="searchForm.spiceLevel" class="glass-select">
                <option value="">{{ t('dishes.allSpiceLevels') }}</option>
                <option v-for="level in spiceLevels" :key="level.value" :value="level.value">
                  {{ level.label }}
                </option>
              </select>
              <button @click="searchDishes" class="glass-btn primary">{{ t('dishes.searchBtn') }}</button>
              <button @click="resetSearch" class="glass-btn">{{ t('dishes.resetBtn') }}</button>
            </div>
          </div>

          <!-- 操作按钮组 -->
          <div class="action-bar">
            <button @click="addDish" class="glass-btn primary">
              {{ t('dishes.addDish') }}
            </button>
            <button @click="showBatchEditDialog" class="glass-btn warning">
              {{ t('dishes.batchEdit') }} ({{ selectedDishes.length }})
            </button>
            <button @click="batchDeleteDishesFunc" class="glass-btn danger">
              {{ t('dishes.batchDelete') }}
            </button>
          </div>

          <!-- 批量模式提示 -->
          <div v-if="batchMode" class="glass-card batch-tip">
            <p>✨ {{ t('dishes.batchTip') }} <strong>{{ selectedDishes.length }}</strong> {{ t('dishes.batchTipItems') }}</p>
            <div class="batch-actions">
              <button @click="selectAllDishes" class="glass-btn-sm">{{ t('dishes.selectAll') }}</button>
              <button @click="clearSelection" class="glass-btn-sm">{{ t('dishes.clearSelection') }}</button>
              <button @click="exitBatchMode" class="glass-btn-sm danger">{{ t('dishes.exitBatchMode') }}</button>
            </div>
          </div>

          <!-- 菜品卡片网格 -->
          <div class="dishes-modern-grid">
            <div v-for="dish in paginatedDishes" :key="dish._id"
              class="dish-glass-card"
              :class="{ selected: selectedDishes.includes(dish._id), 'batch-active': batchMode }"
              @click="batchMode ? toggleDishSelection(dish._id) : null">
              
              <!-- 批量选择标记 -->
              <div v-if="batchMode" class="batch-indicator" @click.stop="toggleDishSelection(dish._id)">
                <input type="checkbox" :checked="selectedDishes.includes(dish._id)"/>
              </div>

              <!-- 菜品图片 -->
              <div class="dish-img-wrapper">
                <img :src="dish.image" :alt="dish.name" class="dish-img"/>
                <div class="dish-hover-overlay">
                  <button @click.stop="editDish(dish)" class="overlay-btn primary">✏️ {{ t('dishes.edit') }}</button>
                  <button @click.stop="deleteDish(dish._id)" class="overlay-btn danger">🗑️ {{ t('dishes.delete') }}</button>
                </div>
              </div>

              <!-- 菜品信息 -->
              <div class="dish-content">
                <h3 class="dish-title">{{ dish.name }}</h3>
                <div class="dish-meta">
                  <span class="price-tag">¥{{ dish.price }}</span>
                  <span class="sales-tag">📈 {{ dish.monthlySales }}</span>
                </div>
                <div class="dish-tags">
                  <span class="mini-tag">{{ dish.categoryName }}</span>
                  <span class="mini-tag" :class="`spice-${dish.spiceLevel}`">
                    {{ getSpiceLevelText(dish.spiceLevel) }}
                  </span>
                  <span v-if="dish.flavorName" class="mini-tag flavor">
                    {{ dish.flavorName }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- 分页器 -->
          <div class="glass-card pagination-card">
            <div class="pagination-modern">
              <button @click="handleCurrentChange(currentPage - 1)" 
                :disabled="currentPage === 1" class="page-btn">
                {{ t('dishes.prevPage') }}
              </button>
              <span class="page-info">
                {{ t('dishes.pageInfo') }} <strong>{{ currentPage }}</strong> {{ t('dishes.pageInfoOf') }} {{ Math.ceil(totalDishes / pageSize) }} {{ t('dishes.pageInfoPage') }}
              </span>
              <button @click="handleCurrentChange(currentPage + 1)"
                :disabled="currentPage >= Math.ceil(totalDishes / pageSize)" class="page-btn">
                {{ t('dishes.nextPage') }}
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- 底部抽屉：图片选择（相册/拍照） -->
  <el-drawer
    v-model="imagePickerVisible"
    direction="btt"
    size="220px"
    :with-header="false"
    class="image-picker-drawer"
  >
    <div class="image-picker-sheet">
      <div class="sheet-header">
        <div class="sheet-title">选择图片</div>
        <button class="sheet-close" @click="imagePickerVisible=false" aria-label="关闭">
          <el-icon><Close /></el-icon>
        </button>
      </div>
      <div class="sheet-actions">
        <button class="sheet-btn primary" @click="triggerPick('album')">从相册选择</button>
        <button class="sheet-btn" @click="triggerPick('camera')">拍照</button>
      </div>

      <!-- 隐藏 input，用于相册选择/拍照 -->
      <input
        ref="fileInputAlbumRef"
        class="hidden-file-input"
        type="file"
        accept="image/*"
        multiple
        @change="onFileChange('album', $event)"
      />
      <input
        ref="fileInputCameraRef"
        class="hidden-file-input"
        type="file"
        accept="image/*"
        capture="environment"
        @change="onFileChange('camera', $event)"
      />
    </div>
  </el-drawer>

  <!-- 店铺名字/简介（移动端）编辑弹窗 -->
  <el-drawer
    v-model="shopProfileDrawerVisible"
    direction="btt"
    size="60%"
    :with-header="false"
    class="mobile-sheet"
  >
    <div class="mobile-sheet-header">
      <span class="mobile-sheet-title">编辑店铺信息</span>
      <button class="mobile-sheet-close" @click="shopProfileDrawerVisible=false" aria-label="关闭">
        <el-icon><Close /></el-icon>
      </button>
    </div>
    <div class="mobile-sheet-body">
    <el-form :model="shopProfileForm" label-width="80px">
      <el-form-item label="店铺名字">
        <el-input v-model="shopProfileForm.name" placeholder="请输入店铺名字" maxlength="20" show-word-limit />
      </el-form-item>
      <el-form-item label="店铺简介">
        <el-input
          v-model="shopProfileForm.description"
          type="textarea"
          :rows="4"
          placeholder="请输入店铺简介"
          maxlength="80"
          show-word-limit
        />
      </el-form-item>
    </el-form>
  </div>
    <div class="mobile-sheet-footer">
      <el-button class="mobile-sheet-btn" @click="shopProfileDrawerVisible=false">取消</el-button>
      <el-button class="mobile-sheet-btn" type="primary" @click="saveShopProfile">保存</el-button>
    </div>
  </el-drawer>

  <!-- 统一弹窗盒子：PC/移动端共用，逻辑不变，仅调整DOM位置 -->
  <!-- 移动端：菜品编辑 bottom-sheet（保留PC el-dialog） -->
  <el-drawer
    v-model="dishDrawerVisible"
    direction="btt"
    size="78%"
    :with-header="false"
    class="mobile-sheet"
  >
    <div class="mobile-sheet-header">
      <span class="mobile-sheet-title">{{ dialogTitle }}</span>
      <button class="mobile-sheet-close" @click="dishDrawerVisible=false" aria-label="关闭">
        <el-icon><Close /></el-icon>
      </button>
    </div>

    <div class="mobile-sheet-body">
      <el-form :model="dishForm" :rules="dishRules" ref="dishFormRef" label-width="90px">
        <el-form-item :label="t('dishes.dishName')" prop="name">
          <el-input v-model="dishForm.name" :placeholder="t('dishes.dishName')" />
        </el-form-item>
        <el-form-item :label="t('dishes.dishDescription')" prop="description">
          <el-input v-model="dishForm.description" type="textarea" :rows="3" :placeholder="t('dishes.dishDescriptionPlaceholder')" />
        </el-form-item>
        <el-form-item :label="t('dishes.dishImage')" prop="image">
          <div class="dish-image-upload">
            <img v-if="dishForm.image" :src="dishForm.image" class="dish-preview" />
            <div v-else class="dish-preview empty">暂无图片</div>
            <el-button type="primary" plain style="width: 100%; margin-top: 8px;" @click="pickDishImage">
              从相册选择图片
            </el-button>
          </div>
        </el-form-item>
        <el-form-item :label="t('dishes.dishPrice')" prop="price">
          <el-input-number v-model="dishForm.price" :min="0" :precision="2" :step="0.1" style="width: 100%;" />
        </el-form-item>
        <el-form-item :label="t('dishes.dishCategory')" prop="categoryId">
          <el-select v-model="dishForm.categoryId" :placeholder="t('dishes.selectCategory')" style="width: 100%;">
            <el-option v-for="cat in categories" :key="cat.value" :label="cat.label" :value="cat.value" />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('dishes.spiceLevel')" prop="spiceLevel">
          <el-select v-model="dishForm.spiceLevel" :placeholder="t('dishes.selectSpiceLevel')" style="width: 100%;">
            <el-option v-for="level in spiceLevels" :key="level.value" :label="level.label" :value="level.value" />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('dishes.flavor')" prop="flavor">
          <el-select v-model="dishForm.flavor" :placeholder="t('dishes.selectFlavor')" style="width: 100%;">
            <el-option v-for="flavor in flavors" :key="flavor.value" :label="flavor.label" :value="flavor.value" />
          </el-select>
        </el-form-item>
        <el-form-item :label="t('dishes.monthlySales')">
          <el-input-number v-model="dishForm.monthlySales" :min="0" style="width: 100%;" />
        </el-form-item>
      </el-form>
    </div>

    <div class="mobile-sheet-footer">
      <el-button class="mobile-sheet-btn" @click="dishDrawerVisible=false">取消</el-button>
      <el-button class="mobile-sheet-btn" type="primary" @click="saveDish">保存</el-button>
    </div>
  </el-drawer>

  <!-- 移动端：分类管理 bottom-sheet -->
  <el-drawer v-model="manageCategoriesDrawerVisible" direction="btt" size="70%" :with-header="false" class="mobile-sheet">
    <div class="mobile-sheet-header">
      <span class="mobile-sheet-title">{{ t('dishes.manageCategoriesTitle') }}</span>
      <button class="mobile-sheet-close" @click="manageCategoriesDrawerVisible=false" aria-label="关闭"><el-icon><Close /></el-icon></button>
    </div>
    <div class="mobile-sheet-body">
      <div class="mobile-list">
        <div v-for="(category, index) in categoriesForm" :key="index" class="mobile-list-item">
          <div class="mobile-list-item-main">
            <el-input v-model="category.label" :placeholder="t('dishes.categoryName')" class="mobile-list-input" />
            <el-input v-model="category.value" :placeholder="t('dishes.categoryValue')" class="mobile-list-input" />

            <!-- 分类图标上传 + 预览 -->
            <div class="category-icon-row">
              <div class="category-icon-preview" @click="pickCategoryIcon(index)">
                <img v-if="category.icon" :src="category.icon" alt="icon" />
                <div v-else class="category-icon-empty">上传图标</div>
              </div>
              <el-button size="small" plain @click.stop="pickCategoryIcon(index)">上传</el-button>
              <el-button v-if="category.icon" size="small" type="danger" plain @click.stop="category.icon=''">清除</el-button>
            </div>
          </div>
          <button class="mobile-list-delete" @click="removeCategoryItem(index)" aria-label="删除">
            <el-icon><Close /></el-icon>
          </button>
        </div>
      </div>
    </div>
    <div class="mobile-sheet-footer">
      <el-button class="mobile-sheet-btn" @click="addCategoryItem" plain>+ 新增分类</el-button>
      <el-button class="mobile-sheet-btn" type="primary" @click="saveCategories">保存</el-button>
    </div>
  </el-drawer>

  <!-- 移动端：辣度管理 bottom-sheet -->
  <el-drawer v-model="manageSpiceLevelsDrawerVisible" direction="btt" size="70%" :with-header="false" class="mobile-sheet">
    <div class="mobile-sheet-header">
      <span class="mobile-sheet-title">{{ t('dishes.manageSpiceLevelsTitle') }}</span>
      <button class="mobile-sheet-close" @click="manageSpiceLevelsDrawerVisible=false" aria-label="关闭"><el-icon><Close /></el-icon></button>
    </div>
    <div class="mobile-sheet-body">
      <div class="mobile-list">
        <div v-for="(spiceLevel, index) in spiceLevelsForm" :key="index" class="mobile-list-item">
          <div class="mobile-list-item-main">
            <el-input v-model="spiceLevel.label" :placeholder="t('dishes.spiceLevelName')" class="mobile-list-input" />
            <el-rate v-model="spiceLevel.value" :max="5" :allow-half="false" class="mobile-rate" />
          </div>
          <button class="mobile-list-delete" @click="removeSpiceLevelItem(index)" aria-label="删除">
            <el-icon><Close /></el-icon>
          </button>
        </div>
      </div>
    </div>
    <div class="mobile-sheet-footer">
      <el-button v-if="spiceLevelsForm.length < 6" class="mobile-sheet-btn" @click="addSpiceLevelItem" plain>+ 新增辣度</el-button>
      <el-button class="mobile-sheet-btn" type="primary" @click="saveSpiceLevels">保存</el-button>
    </div>
  </el-drawer>

  <!-- 移动端：口味管理 bottom-sheet -->
  <el-drawer v-model="manageFlavorsDrawerVisible" direction="btt" size="70%" :with-header="false" class="mobile-sheet">
    <div class="mobile-sheet-header">
      <span class="mobile-sheet-title">{{ t('dishes.manageFlavorsTitle') }}</span>
      <button class="mobile-sheet-close" @click="manageFlavorsDrawerVisible=false" aria-label="关闭"><el-icon><Close /></el-icon></button>
    </div>
    <div class="mobile-sheet-body">
      <div class="mobile-list">
        <div v-for="(flavor, index) in flavorsForm" :key="index" class="mobile-list-item">
          <div class="mobile-list-item-main">
            <el-input v-model="flavor.label" :placeholder="t('dishes.flavorName')" class="mobile-list-input" />
            <el-input v-model="flavor.value" :placeholder="t('dishes.flavorValue')" class="mobile-list-input" />
          </div>
          <button class="mobile-list-delete" @click="removeFlavorItem(index)" aria-label="删除">
            <el-icon><Close /></el-icon>
          </button>
        </div>
      </div>
    </div>
    <div class="mobile-sheet-footer">
      <el-button class="mobile-sheet-btn" @click="addFlavorItem" plain>+ 新增口味</el-button>
      <el-button class="mobile-sheet-btn" type="primary" @click="saveFlavors">保存</el-button>
    </div>
  </el-drawer>

  <!-- 分类图标上传隐藏input（PC/移动共用触发） -->
  <input
    ref="pcCategoryIconInputRef"
    class="hidden-file-input"
    type="file"
    accept="image/*"
    @change="onPcCategoryIconChange"
  />

  <!-- PC端轮播图预览对话框 -->
  <el-dialog v-model="carouselPreviewVisible" :title="`轮播图预览 (${carouselPreviewIndex + 1}/${shopInfo.carouselImages.length})`" width="70%" class="carousel-preview-dialog">
    <div class="carousel-preview-container">
      <img :src="getCarouselUrl(shopInfo.carouselImages[carouselPreviewIndex])" class="preview-full-img" />
      <div v-if="getCarouselCaption(shopInfo.carouselImages[carouselPreviewIndex])" class="preview-text">
        {{ getCarouselCaption(shopInfo.carouselImages[carouselPreviewIndex]) }}
      </div>
      <div class="preview-controls">
        <el-button :disabled="carouselPreviewIndex === 0" @click="carouselPreviewIndex--">
          <el-icon><ArrowLeft /></el-icon>
        </el-button>
        <el-button :disabled="carouselPreviewIndex === shopInfo.carouselImages.length - 1" @click="carouselPreviewIndex++">
          <el-icon><ArrowRight /></el-icon>
        </el-button>
      </div>
    </div>
  </el-dialog>

  <!-- PC端店铺编辑弹窗：轮播图替换上传隐藏input -->
  <input
    ref="pcShopCarouselReplaceInputRef"
    class="hidden-file-input"
    type="file"
    accept="image/*"
    @change="onPcShopCarouselReplaceChange"
  />

  <div class="dialogs-box">
    <!-- 对话框部分保持原有逻辑，样式更新 -->
    <!-- 店铺信息编辑对话框 -->
    <el-dialog v-model="shopDialogVisible" :title="t('dishes.editShopInfo')" width="600px" class="glass-dialog">
      <el-form :model="shopForm" :rules="shopRules" ref="shopFormRef" label-width="100px">
        <el-form-item :label="t('dishes.shopName')" prop="name">
          <el-input v-model="shopForm.name" :placeholder="t('dishes.shopNamePlaceholder')"/>
        </el-form-item>
        <el-form-item :label="t('dishes.shopAddress')" prop="address">
          <el-input v-model="shopForm.address" :placeholder="t('dishes.shopAddressPlaceholder')"/>
        </el-form-item>
        <el-form-item :label="t('dishes.shopLogo')" prop="logo">
          <el-input v-model="shopForm.logo" :placeholder="t('dishes.imagePlaceholder')"/>
        </el-form-item>
        <el-form-item :label="t('dishes.carouselImages')">
          <div class="carousel-edit-list">
            <div v-for="(image, index) in shopForm.carouselImages" :key="index" class="carousel-edit-item">
              <div class="carousel-thumb" @click="replaceShopCarouselAt(index)" title="点击替换图片">
                <img v-if="getCarouselUrl(image)" :src="getCarouselUrl(image)" class="thumb-img" />
                <div v-else class="thumb-empty">
                  <el-icon><PictureRounded /></el-icon>
                </div>
                <div class="thumb-actions">
                  <el-button type="primary" size="small" circle @click.stop="replaceShopCarouselAt(index)">
                    <el-icon><CameraFilled /></el-icon>
                  </el-button>
                </div>
              </div>
              <div class="carousel-url">
                <el-input v-model="shopForm.carouselImages[index].imgUrl" :placeholder="t('dishes.imagePlaceholder')" />
                <el-input v-model="shopForm.carouselImages[index].text" placeholder="请输入说明（可选）" style="margin-top:8px;" />
                <button @click.prevent="removeCarouselImageUrl(index)" class="remove-btn">{{ t('dishes.deleteBtn') }}</button>
              </div>
            </div>
            <div v-if="shopForm.carouselImages.length < 6" class="carousel-add">
              <button @click.prevent="addCarouselImageUrl" class="add-btn">
                {{ t('dishes.addCarousel') }}
              </button>
            </div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <button @click="shopDialogVisible = false" class="dialog-btn">{{ t('dishes.cancel') }}</button>
        <button @click="saveShopInfo" class="dialog-btn primary">{{ t('dishes.save') }}</button>
          </template>

    </el-dialog>

    <!-- 每日推荐编辑对话框 -->
    <el-dialog v-model="newDishCarouselDialog" :title="t('dishes.editDailyRecommend')" width="600px" class="glass-dialog">
      <div class="url-list">
        <div v-for="(image, index) in newDishCarouselForm" :key="index" class="url-item">
          <el-input v-model="newDishCarouselForm[index]" :placeholder="t('dishes.imagePlaceholder')"/>
          <button @click="removeNewDishCarouselImage(index)" class="remove-btn">{{ t('dishes.deleteBtn') }}</button>
      </div>
        <button @click="addNewDishCarouselImage" class="add-btn">{{ t('dishes.addRecommend') }}</button>
      </div>
      <template #footer>
        <button @click="newDishCarouselDialog = false" class="dialog-btn">{{ t('dishes.cancel') }}</button>
        <button @click="saveNewDishCarousel" class="dialog-btn primary">{{ t('dishes.save') }}</button>
      </template>
    </el-dialog>

    <!-- 菜品编辑对话框 -->
    <el-dialog v-model="dishDialogVisible" :title="dialogTitle" width="600px" class="glass-dialog">
      <el-form :model="dishForm" :rules="dishRules" ref="dishFormRef" label-width="100px">
        <el-form-item :label="t('dishes.dishName')" prop="name">
          <el-input v-model="dishForm.name" :placeholder="t('dishes.dishName')"/>
        </el-form-item>
        <el-form-item :label="t('dishes.dishDescription')" prop="description">
          <el-input v-model="dishForm.description" type="textarea" :rows="3" :placeholder="t('dishes.dishDescriptionPlaceholder')"/>
        </el-form-item>
        <el-form-item :label="t('dishes.dishImage')" prop="image">
          <div style="width: 100%;">
            <div style="display:flex; gap:8px; align-items:center;">
              <el-input v-model="dishForm.image" :placeholder="t('dishes.imagePlaceholder')" style="flex:1;"/>
              <el-button type="primary" plain @click="pickDishImagePc">上传</el-button>
            </div>
            <div v-if="dishForm.image" style="margin-top:10px;">
              <img :src="dishForm.image" alt="dish" style="width:120px;height:120px;object-fit:cover;border-radius:10px;border:1px solid var(--el-border-color);" />
            </div>
            <input
              ref="pcDishImageInputRef"
              class="hidden-file-input"
              type="file"
              accept="image/*"
              @change="onPcDishImageChange"
            />
          </div>
        </el-form-item>
        <el-form-item :label="t('dishes.dishPrice')" prop="price">
          <el-input-number v-model="dishForm.price" :min="0" :precision="2" :step="0.1"/>
        </el-form-item>
        <el-form-item :label="t('dishes.dishCategory')" prop="categoryId">
          <el-select v-model="dishForm.categoryId" :placeholder="t('dishes.selectCategory')">
            <el-option v-for="cat in categories" :key="cat.value" :label="cat.label" :value="cat.value"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="t('dishes.spiceLevel')" prop="spiceLevel">
          <el-select v-model="dishForm.spiceLevel" :placeholder="t('dishes.selectSpiceLevel')">
            <el-option v-for="level in spiceLevels" :key="level.value" :label="level.label" :value="level.value"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="t('dishes.flavor')" prop="flavor">
          <el-select v-model="dishForm.flavor" :placeholder="t('dishes.selectFlavor')">
            <el-option v-for="flavor in flavors" :key="flavor.value" :label="flavor.label" :value="flavor.value"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="t('dishes.monthlySales')">
          <el-input-number v-model="dishForm.monthlySales" :min="0"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <button @click="dishDialogVisible = false" class="dialog-btn">{{ t('dishes.cancel') }}</button>
        <button @click="saveDish" class="dialog-btn primary">{{ t('dishes.save') }}</button>
      </template>
    </el-dialog>

    <!-- 分类管理对话框 -->
    <el-dialog v-model="manageCategoriesDialog" :title="t('dishes.manageCategoriesTitle')" width="500px" class="glass-dialog">
      <div class="manage-list">
        <div v-for="(category, index) in categoriesForm" :key="index" class="manage-row">
          <div class="category-icon-preview pc" @click="pickCategoryIcon(index)" title="点击上传/替换图标">
            <img v-if="category.icon" :src="category.icon" alt="icon" />
            <div v-else class="category-icon-empty">上传图标</div>
          </div>
          <el-input v-model="category.label" :placeholder="t('dishes.categoryName')"/>
          <el-input v-model="category.value" :placeholder="t('dishes.categoryValue')"/>
          <button @click="removeCategoryItem(index)" class="remove-btn-sm">{{ t('dishes.deleteBtn') }}</button>
        </div>
        <button @click="addCategoryItem" class="add-btn">{{ t('dishes.addCategory') }}</button>
      </div>
      <template #footer>
        <button @click="manageCategoriesDialog = false" class="dialog-btn">{{ t('dishes.cancel') }}</button>
        <button @click="saveCategories" class="dialog-btn primary">{{ t('dishes.save') }}</button>
      </template>
    </el-dialog>

    <!-- 辣度管理对话框 -->
    <el-dialog v-model="manageSpiceLevelsDialog" :title="t('dishes.manageSpiceLevelsTitle')" width="500px" class="glass-dialog">
      <div class="manage-list">
        <div v-for="(spiceLevel, index) in spiceLevelsForm" :key="index" class="manage-row">
          <el-input v-model="spiceLevel.label" :placeholder="t('dishes.spiceLevelName')"/>
          <el-rate v-model="spiceLevel.value" :max="5" :allow-half="false" />
          <button @click="removeSpiceLevelItem(index)" class="remove-btn-sm">{{ t('dishes.deleteBtn') }}</button>
        </div>
        <button v-if="spiceLevelsForm.length < 6" @click="addSpiceLevelItem" class="add-btn">{{ t('dishes.addSpiceLevel') }}</button>
      </div>
      <template #footer>
        <button @click="manageSpiceLevelsDialog = false" class="dialog-btn">{{ t('dishes.cancel') }}</button>
        <button @click="saveSpiceLevels" class="dialog-btn primary">{{ t('dishes.save') }}</button>
      </template>
    </el-dialog>

    <!-- 口味管理对话框 -->
    <el-dialog v-model="manageFlavorsDialog" :title="t('dishes.manageFlavorsTitle')" width="500px" class="glass-dialog">
      <div class="manage-list">
        <div v-for="(flavor, index) in flavorsForm" :key="index" class="manage-row">
          <el-input v-model="flavor.label" :placeholder="t('dishes.flavorName')"/>
          <el-input v-model="flavor.value" :placeholder="t('dishes.flavorValue')"/>
          <button @click="removeFlavorItem(index)" class="remove-btn-sm">{{ t('dishes.deleteBtn') }}</button>
        </div>
        <button @click="addFlavorItem" class="add-btn">{{ t('dishes.addFlavor') }}</button>
      </div>
      <template #footer>
        <button @click="manageFlavorsDialog = false" class="dialog-btn">{{ t('dishes.cancel') }}</button>
        <button @click="saveFlavors" class="dialog-btn primary">{{ t('dishes.save') }}</button>
      </template>
    </el-dialog>

    <!-- 批量编辑对话框 -->
    <el-dialog v-model="batchEditDialog" :title="t('dishes.batchEditTitle')" width="600px" class="glass-dialog">
      <el-form :model="batchEditForm" label-width="100px">
        <el-form-item :label="t('dishes.dishCategory')">
          <el-select v-model="batchEditForm.category" :placeholder="t('dishes.selectCategoryHint')" clearable>
            <el-option v-for="cat in categories" :key="cat._id || cat.value" :label="cat.label" :value="cat.value"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="t('dishes.spiceLevel')">
          <el-select v-model="batchEditForm.spiceLevel" :placeholder="t('dishes.selectSpiceLevelHint')" clearable>
            <el-option v-for="level in spiceLevels" :key="level._id || level.value" :label="level.label" :value="level.value"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="t('dishes.flavor')">
          <el-select v-model="batchEditForm.flavor" :placeholder="t('dishes.selectFlavorHint')" clearable>
            <el-option v-for="flavor in flavors" :key="flavor._id || flavor.value" :label="flavor.label" :value="flavor.value"/>
          </el-select>
        </el-form-item>
        <el-form-item :label="t('dishes.priceAdjust')">
          <el-radio-group v-model="batchEditForm.priceType">
            <el-radio label="none">{{ t('dishes.noModifyPrice') }}</el-radio>
            <el-radio label="set">{{ t('dishes.setFixedPrice') }}</el-radio>
            <el-radio label="increase">{{ t('dishes.increasePrice') }}</el-radio>
            <el-radio label="decrease">{{ t('dishes.decreasePrice') }}</el-radio>
          </el-radio-group>
          <div v-if="batchEditForm.priceType !== 'none'" style="margin-top: 10px;">
            <el-input-number v-model="batchEditForm.priceValue" :min="0" :precision="2"
              :placeholder="batchEditForm.priceType === 'set' ? t('dishes.enterPrice') : t('dishes.enterAdjustAmount')"/>
            <span v-if="batchEditForm.priceType !== 'set'"> {{ t('dishes.yuan') }}</span>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <button @click="batchEditDialog = false" class="dialog-btn">{{ t('dishes.cancel') }}</button>
        <button @click="confirmBatchEdit" :disabled="batchEditLoading" class="dialog-btn primary">
          {{ t('dishes.confirmEdit') }} ({{ selectedDishes.length }} {{ t('dishes.confirmEditItems') }})
        </button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from "vue";
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox } from "element-plus";
import { ArrowRight, CameraFilled, Close, Plus, Edit, View, Search, Collection, HotWater, Sugar, Refresh, PictureRounded } from '@element-plus/icons-vue';
import axios from 'axios';
import router from '@/router';

// API 导入
import { getDishes, createDish, updateDish, deleteDishApi, batchUpdateDishes as batchUpdateDishesApi, batchDeleteDishes as batchDeleteDishesApi } from '@/api/dishes';
import { getShopInfo, updateShopInfo, getDailyRecommend, updateDailyRecommend } from '@/api/shop';
import { uploadImage } from '@/api/upload';
import { getCategories, batchSaveCategories, getSpiceLevels, batchSaveSpiceLevels, getFlavors, batchSaveFlavors } from '@/api/config';

// 添加请求拦截器，用于添加请求头
const api = axios.create({
  baseURL: import.meta.env.VITE_APP_API_BASE_URL || '/api',
  timeout: 10000,
  withCredentials: true, // 允许携带cookie
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
  }
});

// 请求拦截器
api.interceptors.request.use(
  config => {
    // 在发送请求之前做些什么，例如添加token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    // 对请求错误做些什么
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  response => {
    // 对响应数据做点什么
    return response.data;
  },
  error => {
    // 对响应错误做点什么
    if (error.response) {
      // 服务器返回了错误状态码
      switch (error.response.status) {
        case 401:
          // 未授权，跳转到登录页
          router.push('/login');
          break;
        case 403:
          // 权限不足
          ElMessage.error('权限不足，请联系管理员');
          break;
        case 404:
          // 资源不存在
          ElMessage.error('请求的资源不存在');
          break;
        case 500:
          // 服务器内部错误
          ElMessage.error('服务器内部错误');
          break;
        default:
          // 其他错误
          ElMessage.error(error.response.data.message || '请求失败');
      }
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      ElMessage.error('网络连接异常，请检查网络');
    } else {
      // 发送请求时发生了错误
      ElMessage.error('请求发送失败，请重试');
    }
    return Promise.reject(error);
  }
);

const { t } = useI18n();

// 移动端检测
const isMobile = ref(false);
const mobileMode = ref('edit'); // 'edit' 或 'preview'

const checkIsMobile = () => {
  isMobile.value = window.innerWidth <= 768;
};

// 响应式数据
const batchMode = ref(false);
const selectedDishes = ref([]);
const batchEditDialog = ref(false);
const batchEditLoading = ref(false);
const batchEditForm = reactive({ category: "", spiceLevel: "", flavor: "", priceType: "none", priceValue: 0, status: "" });

const shopInfo = reactive({
  name: "店铺名称",
  description: "",
  address: "",
  logo: "https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg",
  background: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
  carouselImages: [
    { imgUrl: 'https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg', text: '' },
    { imgUrl: 'https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg', text: '' },
    { imgUrl: 'https://fuss10.elemecdn.com/0/6f/e35ff375812e6b0020b6b4e8f9583jpeg.jpeg', text: '' },
    { imgUrl: 'https://fuss10.elemecdn.com/9/bb/e27858e973f5d7d3904835f46abbdjpeg.jpeg', text: '' },
    { imgUrl: 'https://fuss10.elemecdn.com/d/e6/c4d93a3805b3ce3f323f7974e6f78jpeg.jpeg', text: '' },
    { imgUrl: 'https://fuss10.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png', text: '' }
  ],
});

const dailyRecommendDishes = ref([]);

const categories = ref([]);
const spiceLevels = ref([]);
const flavors = ref([]);
const dishes = ref([]);
const totalDishes = ref(0);

const searchForm = reactive({ name: "", category: "", spiceLevel: "", flavor: "" });
const currentPage = ref(1);
const pageSize = ref(12);

const shopDialogVisible = ref(false);

// 移动端：店铺名字/简介编辑弹窗
const shopProfileDialogVisible = ref(false); // PC弹窗仍保留（如需）
const shopProfileDrawerVisible = ref(false); // 移动端底部弹层
const shopProfileForm = reactive({ name: '', description: '' });
const newDishCarouselDialog = ref(false);
const dishDialogVisible = ref(false); // PC弹窗
const dishDrawerVisible = ref(false); // 移动端底部弹层
const manageCategoriesDialog = ref(false); // PC弹窗
const manageCategoriesDrawerVisible = ref(false); // 移动端底部弹层
const manageSpiceLevelsDialog = ref(false); // PC弹窗
const manageSpiceLevelsDrawerVisible = ref(false); // 移动端底部弹层
const manageFlavorsDialog = ref(false); // PC弹窗
const manageFlavorsDrawerVisible = ref(false); // 移动端底部弹层
const dialogTitle = ref("");

const shopForm = reactive({ name: "", address: "", logo: "", carouselImages: [] });

// 轮播图兼容：后端可能返回 string[] 或 {imgUrl, text}[]
const getCarouselUrl = (item) => {
  if (!item) return '';
  if (typeof item === 'string') return item;
  return item.imgUrl || '';
};
const getCarouselCaption = (item) => {
  if (!item) return '';
  if (typeof item === 'string') return '';
  return item.text || '';
};
const normalizeCarousel = (arr) => {
  if (!Array.isArray(arr)) return [];
  return arr.map((it) => (typeof it === 'string' ? { imgUrl: it, text: '' } : { imgUrl: it?.imgUrl || '', text: it?.text || '' }));
};
const newDishCarouselForm = ref([]);
const categoriesForm = ref([]);
const spiceLevelsForm = ref([]);
const flavorsForm = ref([]);
const dishForm = reactive({ _id: null, name: "", description: "", image: "", price: 0, categoryId: "", spiceLevel: 0, flavor: "", monthlySales: 0 });

const shopFormRef = ref();
const dishFormRef = ref();

const shopRules = {
  name: [{ required: true, message: "请输入店铺名称", trigger: "blur" }],
  address: [{ required: true, message: "请输入店铺地址", trigger: "blur" }],
  logo: [{ required: true, message: "请输入店铺图标URL", trigger: "blur" }],
};

const dishRules = {
  name: [{ required: true, message: "请输入菜品名称", trigger: "blur" }],
  image: [{ required: true, message: "请输入菜品图片URL", trigger: "blur" }],
  price: [{ required: true, message: "请输入菜品价格", trigger: "blur" }],
  categoryId: [{ required: true, message: "请选择菜品分类", trigger: "change" }],
  spiceLevel: [{ required: true, message: "请选择辣度等级", trigger: "change" }],
};

// 计算属性
const paginatedDishes = computed(() => dishes.value);

// 工具方法
const getSpiceLevelText = (level) => spiceLevels.value.find(s => s.value === level)?.label || "未知";

const getSpiceLevelTagType = (level) => {
  const typeMap = {
    0: 'info',
    1: 'warning', 
    2: 'danger',
    3: 'danger',
    4: 'danger'
  };
  return typeMap[level] || 'info';
};

const filterByCategory = (cat) => {
  searchForm.category = cat;
  searchDishes();
};

const getFlavorText = (flavor) => flavors.value.find(f => f.value === flavor)?.label || "未知";

// =========================
// 图片选择抽屉（H5）
// =========================
const imagePickerVisible = ref(false);
const imagePickerTarget = ref(/** @type {'background'|'avatar'|'carousel'|'dishImage'} */ ('background'));

const fileInputAlbumRef = ref(null);
const fileInputCameraRef = ref(null);

// PC端上传 refs
const pcLogoInputRef = ref(null);
const pcDishImageInputRef = ref(null);
// 分类图标上传
const pcCategoryIconInputRef = ref(null);
const categoryIconPickIndex = ref(-1);

// PC端轮播图预览
const carouselPreviewVisible = ref(false);
const carouselPreviewIndex = ref(0);

// PC端编辑弹窗：轮播图单张替换上传
const pcShopCarouselReplaceInputRef = ref(null);
const pcReplaceCarouselIndex = ref(-1);

const openImagePicker = (target) => {
  imagePickerTarget.value = target;
  imagePickerVisible.value = true;
};

const triggerPick = (type) => {
  // 说明：部分 iOS/Safari 不允许在 setTimeout 中触发文件选择器
  // 必须尽量保持在“用户点击事件”的同步调用栈内执行 input.click()
  const el = type === 'camera' ? fileInputCameraRef.value : fileInputAlbumRef.value;
  if (!el) return;

  // 先同步触发选择器
  el.value = '';
  el.click();

  // 再关闭抽屉（避免遮挡）
  imagePickerVisible.value = false;
};

const fileToObjectURL = (file) => {
  if (!file) return '';
  return URL.createObjectURL(file);
};

// 上传图片到后端，返回可访问 URL
const uploadImageAndGetUrl = async (file) => {
  try {
    const res = await uploadImage(file);
    const url = res?.data?.url;
    if (!url) throw new Error('上传成功但未返回url');
    return url;
  } catch (e) {
    console.error('[Dishes] 上传图片失败:', e);
    ElMessage.error(e?.message || '图片上传失败');
    throw e;
  }
};

const persistShopInfo = async (partial) => {
  try {
    const payload = {
      name: shopInfo.name,
      description: shopInfo.description,
      address: shopInfo.address,
      logo: shopInfo.logo,
      background: shopInfo.background,
      carouselImages: shopInfo.carouselImages,
      ...partial,
    };

    const res = await updateShopInfo(payload);
    Object.assign(shopInfo, res.data);
    // 兼容：后端返回若为 string[]，转回对象数组
    shopInfo.carouselImages = normalizeCarousel(shopInfo.carouselImages);
  } catch (e) {
    console.error('[Dishes] 保存店铺图片失败:', e);
    ElMessage.error(e?.response?.data?.message || '保存失败，请重试');
  }
};

// =========================
// PC端：头像上传 + 轮播预览/弹窗替换上传
// =========================
const pickShopLogoPc = () => {
  const el = pcLogoInputRef.value;
  if (!el) return;
  el.value = '';
  el.click();
};

const onPcLogoChange = async (evt) => {
  const file = evt?.target?.files?.[0];
  if (!file) return;
  if (!file.type?.startsWith('image/')) {
    ElMessage.warning('请选择图片文件');
    return;
  }

  const url = await uploadImageAndGetUrl(file);
  shopInfo.logo = url;
  await persistShopInfo({ logo: shopInfo.logo });
  ElMessage.success('头像已更新');
};

// PC端轮播：点击放大预览
const openCarouselPreview = (index) => {
  if (!shopInfo.carouselImages?.length) return;
  carouselPreviewIndex.value = index;
  carouselPreviewVisible.value = true;
};

// PC端编辑弹窗：点击缩略图替换
const replaceShopCarouselAt = (index) => {
  pcReplaceCarouselIndex.value = index;
  const el = pcShopCarouselReplaceInputRef.value;
  if (!el) return;
  el.value = '';
  el.click();
};

const onPcShopCarouselReplaceChange = async (evt) => {
  const file = evt?.target?.files?.[0];
  if (!file) return;
  if (!file.type?.startsWith('image/')) {
    ElMessage.warning('请选择图片文件');
    return;
  }

  const url = await uploadImageAndGetUrl(file);

  const idx = pcReplaceCarouselIndex.value;
  if (idx < 0) return;

  if (!Array.isArray(shopForm.carouselImages)) shopForm.carouselImages = [];
  if (!shopForm.carouselImages[idx]) shopForm.carouselImages[idx] = { imgUrl: '', text: '' };
  // 兼容旧数据：如果是 string，先转成对象
  if (typeof shopForm.carouselImages[idx] === 'string') {
    shopForm.carouselImages[idx] = { imgUrl: shopForm.carouselImages[idx], text: '' };
  }
  shopForm.carouselImages[idx].imgUrl = url;
  ElMessage.success('轮播图已替换（记得点击保存）');
};

// PC端：菜品图片上传
const pickDishImagePc = () => {
  const el = pcDishImageInputRef.value;
  if (!el) return;
  el.value = '';
  el.click();
};

const onPcDishImageChange = async (evt) => {
  const file = evt?.target?.files?.[0];
  if (!file) return;
  if (!file.type?.startsWith('image/')) {
    ElMessage.warning('请选择图片文件');
    return;
  }

  const url = await uploadImageAndGetUrl(file);
  dishForm.image = url;
  ElMessage.success('菜品图片已上传');
};

const onFileChange = async (_type, evt) => {
  const files = Array.from(evt?.target?.files || []);
  if (files.length === 0) return;

  // 背景/头像：只取第一张
  if (imagePickerTarget.value === 'background' || imagePickerTarget.value === 'avatar') {
    const file = files[0];
    if (!file.type?.startsWith('image/')) {
      ElMessage.warning('请选择图片文件');
      return;
    }

    const url = await uploadImageAndGetUrl(file);

    if (imagePickerTarget.value === 'background') {
      shopInfo.background = url;
      await persistShopInfo({ background: shopInfo.background });
      ElMessage.success('背景已更新');
    } else {
      shopInfo.logo = url;
      await persistShopInfo({ logo: shopInfo.logo });
      ElMessage.success('头像已更新');
    }
    return;
  }

  // 轮播：相册支持多选，拍照通常单选；统一按 files 遍历并限制最多6张
  if (imagePickerTarget.value === 'carousel') {
    const remain = 6 - shopInfo.carouselImages.length;
    if (remain <= 0) {
      ElMessage.warning('最多只能选择6张轮播图');
      return;
    }

    const picked = files.filter(f => f.type?.startsWith('image/')).slice(0, remain);
    if (picked.length === 0) {
      ElMessage.warning('请选择图片文件');
      return;
    }

    // 串行上传，避免并发过多导致体验/错误处理复杂
    const urls = [];
    for (const f of picked) {
      const u = await uploadImageAndGetUrl(f);
      urls.push(u);
    }

    shopInfo.carouselImages.push(...urls.map(u => ({ imgUrl: u, text: '' })));
    await persistShopInfo({ carouselImages: shopInfo.carouselImages });

    if (files.length > remain) {
      ElMessage.warning(`最多只能选择6张轮播图，已添加前 ${remain} 张`);
    } else {
      ElMessage.success('轮播图已添加');
    }
  } else if (imagePickerTarget.value === 'dishImage') {
    const file = files[0];
    if (!file.type?.startsWith('image/')) {
      ElMessage.warning('请选择图片文件');
      return;
    }

    const url = await uploadImageAndGetUrl(file);
    dishForm.image = url;
    ElMessage.success('菜品图片已上传');
  }
};

// 需求1：更换背景
const changeBackground = () => {
  openImagePicker('background');
};

// 需求2：点击头像更换
const changeAvatar = () => {
  openImagePicker('avatar');
};

// 移动端：菜品图片从相册选择
const pickDishImage = () => {
  // 复用同一个底部图片选择抽屉：只需要相册即可
  imagePickerTarget.value = 'dishImage';
  // 直接调起相册选择（不走抽屉，体验更像移动端）
  triggerPick('album');
};

// 需求3：店铺轮播图
const addCarouselImage = () => {
  if (shopInfo.carouselImages.length >= 6) {
    ElMessage.warning('最多只能选择6张轮播图');
    return;
  }
  openImagePicker('carousel');
};

const removeCarouselImage = async (index) => {
  shopInfo.carouselImages.splice(index, 1);
  await persistShopInfo({ carouselImages: shopInfo.carouselImages });
  ElMessage.success('图片已删除');
};

// 数据操作方法（对接后端 API）
const fetchDishes = async () => {
  try {
    console.log('[Dishes] 获取菜品列表...');
    const params = {
      page: currentPage.value,
      pageSize: pageSize.value,
      name: searchForm.name || undefined,
      categoryId: searchForm.category || undefined,
      spiceLevel: searchForm.spiceLevel !== "" ? searchForm.spiceLevel : undefined,
      flavor: searchForm.flavor || undefined
    };
    const res = await getDishes(params);
    // 后端返回 { success, data: { list, total } }
    dishes.value = res.data.list || [];
    totalDishes.value = res.data.total || 0;
    console.log('[Dishes] 菜品列表获取成功:', dishes.value.length, '条');
  } catch (error) {
    console.error('[Dishes] 获取菜品失败:', error);
  }
};

/**
 * 获取分类列表
 */
const fetchCategories = async () => {
  try {
    console.log('[Dishes] 获取分类列表...');
    const res = await getCategories();
    categories.value = res.data.list || [];
    console.log('[Dishes] 分类列表:', categories.value);
  } catch (error) {
    console.error('[Dishes] 获取分类失败:', error);
  }
};

/**
 * 获取辣度等级
 */
const fetchSpiceLevels = async () => {
  try {
    console.log('[Dishes] 获取辣度等级...');
    const res = await getSpiceLevels();
    spiceLevels.value = res.data.list || [];
    console.log('[Dishes] 辣度等级:', spiceLevels.value);
  } catch (error) {
    console.error('[Dishes] 获取辣度失败:', error);
  }
};

/**
 * 获取口味列表
 */
const fetchFlavors = async () => {
  try {
    console.log('[Dishes] 获取口味列表...');
    const res = await getFlavors();
    flavors.value = res.data.list || [];
    console.log('[Dishes] 口味列表:', flavors.value);
  } catch (error) {
    console.error('[Dishes] 获取口味失败:', error);
  }
};

/**
 * 获取店铺信息
 */
const fetchShopInfoData = async () => {
  try {
    console.log('[Dishes] 获取店铺信息...');
    const res = await getShopInfo();
    Object.assign(shopInfo, res.data);
    // 兼容后端旧数据：string[] => {url, text}[]
    shopInfo.carouselImages = normalizeCarousel(shopInfo.carouselImages);
    console.log('[Dishes] 店铺信息:', shopInfo);
  } catch (error) {
    console.error('[Dishes] 获取店铺信息失败:', error);
  }
};

/**
 * 获取每日推荐
 */
const fetchDailyRecommendData = async () => {
  try {
    console.log('[Dishes] 获取每日推荐...');
    const res = await getDailyRecommend();
    dailyRecommendDishes.value = res.data.dishes || [];
    console.log('[Dishes] 每日推荐菜品:', dailyRecommendDishes.value);
  } catch (error) {
    console.error('[Dishes] 获取每日推荐失败:', error);
  }
};

// 店铺信息弹窗（PC）里编辑“轮播图URL列表”的方法（与移动端轮播图选择区分命名）
const addCarouselImageUrl = () => shopForm.carouselImages.push({ imgUrl: "", text: "" });
const removeCarouselImageUrl = (index) => shopForm.carouselImages.splice(index, 1);
const addNewDishCarouselImage = () => newDishCarouselForm.value.push("");
const removeNewDishCarouselImage = (index) => newDishCarouselForm.value.splice(index, 1);
const addCategoryItem = () => categoriesForm.value.push({ label: "", value: "", icon: "" });
const removeCategoryItem = (index) => categoriesForm.value.splice(index, 1);

// 分类icon上传（PC/移动共用）：上传后返回url并写入 categoriesForm[index].icon
const pickCategoryIcon = (index) => {
  categoryIconPickIndex.value = index;
  const el = pcCategoryIconInputRef.value;
  if (!el) return;
  el.value = '';
  el.click();
};

const onPcCategoryIconChange = async (evt) => {
  const file = evt?.target?.files?.[0];
  if (!file) return;
  if (!file.type?.startsWith('image/')) {
    ElMessage.warning('请选择图片文件');
    return;
  }
  const url = await uploadImageAndGetUrl(file);
  const idx = categoryIconPickIndex.value;
  if (idx < 0) return;
  if (!categoriesForm.value[idx]) return;
  categoriesForm.value[idx].icon = url;
  ElMessage.success('分类图标已上传');
};
const addSpiceLevelItem = () => {
  if (spiceLevelsForm.value.length >= 6) {
    ElMessage.warning('辣度梯度最多6个');
    return;
  }
  spiceLevelsForm.value.push({ label: "", value: 1 });
};

const clampSpiceStars = () => {
  spiceLevelsForm.value = spiceLevelsForm.value.map(item => ({
    ...item,
    value: Math.min(5, Math.max(1, Number(item.value) || 1))
  }));
};
const removeSpiceLevelItem = (index) => spiceLevelsForm.value.splice(index, 1);
const addFlavorItem = () => flavorsForm.value.push({ label: "", value: "" });
const removeFlavorItem = (index) => flavorsForm.value.splice(index, 1);

const saveCategories = async () => {
  try {
    console.log('[Dishes] 保存分类...');
    // 过滤掉空项，并确保icon字段存在
    const payload = (categoriesForm.value || [])
      .map(c => ({ ...c, icon: (c.icon && String(c.icon).trim()) ? String(c.icon).trim() : null }))
      .filter(c => (c.label || '').trim() && (c.value || '').trim());

    const res = await batchSaveCategories(payload);
    categories.value = res.data.list || [];
    manageCategoriesDrawerVisible.value = false;
    manageCategoriesDialog.value = false;
    ElMessage.success("分类保存成功");
    fetchDishes();
  } catch (error) {
    console.error('[Dishes] 保存分类失败:', error);
  }
};

const saveSpiceLevels = async () => {
  try {
    console.log('[Dishes] 保存辣度...');
    clampSpiceStars();
    const res = await batchSaveSpiceLevels(spiceLevelsForm.value);
    spiceLevels.value = res.data.list || [];
    manageSpiceLevelsDrawerVisible.value = false;
    manageSpiceLevelsDialog.value = false;
    ElMessage.success("辣度等级保存成功");
    fetchDishes();
  } catch (error) {
    console.error('[Dishes] 保存辣度失败:', error);
  }
};

const saveFlavors = async () => {
  try {
    console.log('[Dishes] 保存口味...');
    const res = await batchSaveFlavors(flavorsForm.value);
    flavors.value = res.data.list || [];
    manageFlavorsDrawerVisible.value = false;
    manageFlavorsDialog.value = false;
    ElMessage.success("口味保存成功");
    fetchDishes();
  } catch (error) {
    console.error('[Dishes] 保存口味失败:', error);
  }
};

const editShopInfo = () => {
  // 保证 shopForm.carouselImages 为对象数组，便于编辑 url + 说明
  Object.assign(shopForm, shopInfo);
  shopForm.carouselImages = normalizeCarousel(shopInfo.carouselImages);
  shopDialogVisible.value = true;
};

// 移动端：打开店铺名字/简介编辑
const openShopProfileEdit = () => {
  shopProfileForm.name = shopInfo.name || '';
  shopProfileForm.description = shopInfo.description || '';
  // 仅移动端使用 bottom-sheet
  shopProfileDrawerVisible.value = true;
};

// 移动端：分类/辣度/口味底部弹层打开
const openManageCategories = () => {
  // 确保每个分类都有 icon 字段，方便编辑
  categoriesForm.value = (categories.value || []).map(c => ({ ...c, icon: c.icon || '' }));
  if (isMobile.value) manageCategoriesDrawerVisible.value = true;
  else manageCategoriesDialog.value = true;
};

const openManageSpiceLevels = () => {
  spiceLevelsForm.value = [...spiceLevels.value];
  clampSpiceStars();
  if (isMobile.value) manageSpiceLevelsDrawerVisible.value = true;
  else manageSpiceLevelsDialog.value = true;
};

const openManageFlavors = () => {
  flavorsForm.value = [...flavors.value];
  if (isMobile.value) manageFlavorsDrawerVisible.value = true;
  else manageFlavorsDialog.value = true;
};

const saveShopProfile = async () => {
  try {
    const name = (shopProfileForm.name || '').trim();
    const description = (shopProfileForm.description || '').trim();

    if (!name) {
      ElMessage.warning('请输入店铺名字');
      return;
    }

    // 直接复用同一个更新接口
    shopInfo.name = name;
    shopInfo.description = description;

    const res = await updateShopInfo({
      name: shopInfo.name,
      address: shopInfo.address,
      logo: shopInfo.logo,
      background: shopInfo.background,
      carouselImages: shopInfo.carouselImages,
      description: shopInfo.description,
    });

    Object.assign(shopInfo, res.data);
    shopProfileDrawerVisible.value = false;
    shopProfileDialogVisible.value = false; // 预留PC弹窗时关闭
    ElMessage.success('店铺信息已更新');
  } catch (e) {
    console.error('[Dishes] 保存店铺名字/简介失败:', e);
    ElMessage.error('保存失败，请重试');
  }
};

const saveShopInfo = async () => {
  try {
    await shopFormRef.value.validate();
    console.log('[Dishes] 保存店铺信息...');
    const res = await updateShopInfo(shopForm);
    Object.assign(shopInfo, res.data);
    shopDialogVisible.value = false;
    ElMessage.success("店铺信息保存成功");
  } catch (error) {
    console.error('[Dishes] 保存店铺信息失败:', error);
  }
};

const refreshDailyRecommend = async () => {
  try {
    ElMessage.info('正在刷新推荐菜品...');
    await fetchDailyRecommendData();
    ElMessage.success('推荐菜品已刷新');
  } catch (error) {
    console.error('[Dishes] 刷新推荐菜品失败:', error);
  }
};

const saveNewDishCarousel = async () => {
  try {
    console.log('[Dishes] 保存每日推荐...');
    const res = await updateDailyRecommend(newDishCarouselForm.value);
    if (res?.data?.images && !res?.data?.dishes) {
      // 旧后端返回：仅图片数组，无法恢复为菜品列表，这里仅做日志提示
      console.warn('[Dishes] updateDailyRecommend 返回的是 images（旧结构），推荐列表需要后端返回 dishes 才能展示菜品名称');
    }
    // 兼容：后端若仍返回 images，则不影响关闭弹窗；新接口返回 dishes
    dailyRecommendDishes.value = res.data.dishes || [];
    newDishCarouselDialog.value = false;
    ElMessage.success("每日推荐保存成功");
  } catch (error) {
    console.error('[Dishes] 保存每日推荐失败:', error);
  }
};

const addDish = () => {
  dialogTitle.value = t('dishes.addDishTitle');
  Object.assign(dishForm, { _id: null, name: "", description: "", image: "", price: 0, categoryId: "", spiceLevel: 0, flavor: "", monthlySales: 0 });
  if (isMobile.value) dishDrawerVisible.value = true;
  else dishDialogVisible.value = true;
};

const editDish = (dish) => {
  dialogTitle.value = t('dishes.editDishTitle');
  Object.assign(dishForm, dish);
  if (isMobile.value) dishDrawerVisible.value = true;
  else dishDialogVisible.value = true;
};

const saveDish = async () => {
  try {
    await dishFormRef.value?.validate?.();
    console.log('[Dishes] 保存菜品...', dishForm);
    if (dishForm._id) {
      // 更新菜品
      await updateDish(dishForm._id, {
        name: dishForm.name,
        description: dishForm.description,
        image: dishForm.image,
        price: dishForm.price,
        categoryId: dishForm.categoryId,
        spiceLevel: dishForm.spiceLevel,
        flavor: dishForm.flavor,
        monthlySales: dishForm.monthlySales
      });
    } else {
      // 新增菜品
      await createDish({
        name: dishForm.name,
        description: dishForm.description,
        image: dishForm.image,
        price: dishForm.price,
        categoryId: dishForm.categoryId,
        spiceLevel: dishForm.spiceLevel,
        flavor: dishForm.flavor,
        monthlySales: dishForm.monthlySales
      });
    }
    dishDrawerVisible.value = false;
    dishDialogVisible.value = false;
dishDrawerVisible.value = false;
    ElMessage.success("菜品保存成功");
    fetchDishes();
  } catch (error) {
    console.error('[Dishes] 保存菜品失败:', error);
  }
};

const deleteDish = async (id) => {
  try {
    await ElMessageBox.confirm("确定要删除这个菜品吗？", "提示", { confirmButtonText: "确定", cancelButtonText: "取消", type: "warning" });
    console.log('[Dishes] 删除菜品:', id);
    await deleteDishApi(id);
    ElMessage.success("删除成功");
    fetchDishes();
  } catch (error) {
    if (error !== "cancel") {
      console.error('[Dishes] 删除菜品失败:', error);
    }
  }
};

const showBatchEditDialog = () => {
  batchMode.value = true;
  if (selectedDishes.value.length === 0) {
    ElMessage.warning("请先选择要编辑的菜品");
    return;
  }
  Object.assign(batchEditForm, { category: "", spiceLevel: "", flavor: "", priceType: "none", priceValue: 0, status: "" });
  batchEditDialog.value = true;
};

const toggleDishSelection = (dishId) => {
  const index = selectedDishes.value.indexOf(dishId);
  if (index > -1) selectedDishes.value.splice(index, 1);
  else selectedDishes.value.push(dishId);
};

const selectAllDishes = () => {
  selectedDishes.value = paginatedDishes.value.map(d => d._id);
};

const clearSelection = () => {
  selectedDishes.value = [];
};

const exitBatchMode = () => {
  batchMode.value = false;
  selectedDishes.value = [];
};

const confirmBatchEdit = async () => {
  try {
    batchEditLoading.value = true;
    if (selectedDishes.value.length === 0) {
      ElMessage.warning("请先选择要编辑的菜品");
      return;
    }
    
    // 构建更新数据
    const updateData = {};
    if (batchEditForm.category) updateData.categoryId = batchEditForm.category;
    if (batchEditForm.spiceLevel !== "") updateData.spiceLevel = batchEditForm.spiceLevel;
    if (batchEditForm.flavor) updateData.flavor = batchEditForm.flavor;
    if (batchEditForm.priceType !== "none" && batchEditForm.priceValue > 0) {
      updateData.priceType = batchEditForm.priceType;
      updateData.priceValue = batchEditForm.priceValue;
    }
    
    if (Object.keys(updateData).length === 0) {
      ElMessage.warning("请至少选择一个要修改的字段");
      return;
    }
    
    console.log('[Dishes] 批量编辑:', selectedDishes.value, updateData);
    await batchUpdateDishesApi(selectedDishes.value, updateData);
    
    ElMessage.success(`成功编辑 ${selectedDishes.value.length} 个菜品`);
    batchEditDialog.value = false;
    exitBatchMode();
    fetchDishes();
  } catch (error) {
    console.error('[Dishes] 批量编辑失败:', error);
  } finally {
    batchEditLoading.value = false;
  }
};

const batchDeleteDishesFunc = async () => {
  if (selectedDishes.value.length === 0) {
    ElMessage.warning("请先选择要删除的菜品");
    return;
  }
  try {
    await ElMessageBox.confirm(`确定要删除选中的 ${selectedDishes.value.length} 个菜品吗？`, "批量删除确认", {
      confirmButtonText: "确定", cancelButtonText: "取消", type: "warning"
    });
    console.log('[Dishes] 批量删除:', selectedDishes.value);
    await batchDeleteDishesApi(selectedDishes.value);
    ElMessage.success(`成功删除 ${selectedDishes.value.length} 个菜品`);
    exitBatchMode();
    fetchDishes();
  } catch (error) {
    if (error !== "cancel") {
      console.error('[Dishes] 批量删除失败:', error);
    }
  }
};

const searchDishes = () => {
  currentPage.value = 1;
  fetchDishes();
};

const resetSearch = () => {
  Object.assign(searchForm, { name: "", category: "", spiceLevel: "", flavor: "" });
  currentPage.value = 1;
  fetchDishes();
};

const handleSizeChange = (val) => {
  pageSize.value = val;
  currentPage.value = 1;
  fetchDishes();
};

const handleCurrentChange = (val) => {
  if (val >= 1 && val <= Math.ceil(totalDishes.value / pageSize.value)) {
    currentPage.value = val;
    fetchDishes();
  }
};

onMounted(async () => {
  console.log('[Dishes] 页面初始化...');
  
  // 初始化移动端检测
  checkIsMobile();
  window.addEventListener('resize', checkIsMobile);
  
  // 并行加载所有数据
  await Promise.all([
    fetchCategories(),
    fetchSpiceLevels(),
    fetchFlavors(),
    fetchShopInfoData(),
    fetchDailyRecommendData()
  ]);
  
  // 同步表单数据
  categoriesForm.value = [...categories.value];
  spiceLevelsForm.value = [...spiceLevels.value];
  flavorsForm.value = [...flavors.value];
  
  // 加载菜品列表
  fetchDishes();
  console.log('[Dishes] 页面初始化完成');
});

onUnmounted(() => {
  window.removeEventListener('resize', checkIsMobile);
});
</script>

<style scoped>
/* CSS 变量 - 配色系统 */
:root {
  --primary-100: #d4eaf7;
  --primary-200: #b6ccd8;
  --primary-300: #3b3c3d;
  --accent-100: #71c4ef;
  --accent-200: #00668c;
  --text-100: #1d1c1c;
  --text-200: #313d44;
  --bg-100: #fffefb;
  --bg-200: #f5f4f1;
  --bg-300: #cccbc8;
}

/* 主容器 */
.dishes-glassmorphism {
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  font-family: 'Inter', 'PingFang SC', sans-serif;
  pointer-events: auto; /* 确保内容可点击 */
}

/* 弥散背景 */
.diffused-background {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  background: linear-gradient(135deg, var(--bg-100) 0%, var(--primary-100) 50%, var(--bg-200) 100%);
  overflow: hidden;
  pointer-events: none; /* 不阻止点击事件 */
  transition: background 0.3s;
}

html.dark .diffused-background {
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0f0f0f 100%);
}

/* 光晕球体 */
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
  animation: float 20s infinite ease-in-out;
}

.blob-1 {
  width: 500px;
  height: 500px;
  top: -100px;
  left: -100px;
  background: radial-gradient(circle, var(--accent-100), transparent);
  animation-delay: 0s;
}

.blob-2 {
  width: 400px;
  height: 400px;
  top: 50%;
  right: -100px;
  background: radial-gradient(circle, var(--primary-200), transparent);
  animation-delay: 7s;
}

.blob-3 {
  width: 350px;
  height: 350px;
  bottom: -100px;
  left: 40%;
  background: radial-gradient(circle, var(--accent-200), transparent);
  animation-delay: 14s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(100px, -50px) scale(1.1); }
  66% { transform: translate(-50px, 100px) scale(0.9); }
}

/* 噪点覆盖层 */
.noise-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
}

/* 玻璃容器 - PC优化 */
.glass-container {
  position: relative;
  z-index: 1;
  padding: 40px;
  max-width: 1920px;
  margin: 0 auto;
  min-height: 100vh;
  pointer-events: auto; /* 确保内容可点击 */
}

/* 玻璃拟态卡片 */
.glass-card {
  background: rgba(255, 254, 251, 0.7);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 24px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.15);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

html.dark .glass-card {
  background: rgba(30, 30, 30, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
}

.glass-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 100%);
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
}

html.dark .glass-card::before {
  background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 100%);
}

.glass-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 48px rgba(31, 38, 135, 0.25);
  filter: brightness(1.05);
}

html.dark .glass-card:hover {
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.7);
  filter: brightness(1.15);
}

.glass-card:hover::before {
  opacity: 1;
}

/* 页面标题 */
.page-header {
  margin-bottom: 32px;
}

.page-title-wrapper {
  text-align: left;
}

.page-title {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-100);
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: color 0.3s;
}

html.dark .page-title {
  color: #e5eaf3;
}

.icon-title {
  width: 42px;
  height: 42px;
  fill: var(--accent-200);
}

.page-subtitle {
  font-size: 16px;
  color: var(--text-200);
  margin: 0;
  opacity: 0.8;
  margin-left: 58px;
  transition: color 0.3s;
}

html.dark .page-subtitle {
  color: #909399;
}

.card-header-modern {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.card-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-100);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: color 0.3s;
}

html.dark .card-title {
  color: #e5eaf3;
}

.icon-small {
  width: 20px;
  height: 20px;
  fill: var(--accent-200);
}

.header-actions {
  display: flex;
  gap: 10px;
}

.glass-btn {
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid rgba(113, 196, 239, 0.3);
  background: rgba(255, 255, 255, 0.5);
  color: var(--text-200);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.glass-btn:hover {
  background: rgba(113, 196, 239, 0.2);
  border-color: var(--accent-100);
}

.glass-btn.active {
  background: var(--accent-100);
  color: white;
  border-color: var(--accent-100);
}

/* 图表容器 */
.chart-container {
  height: 200px;
}

.trend-chart {
  width: 100%;
  height: 100%;
}

.area-fill {
  fill: url(#areaGradient);
  opacity: 0.3;
}

.trend-line {
  fill: none;
  stroke: var(--accent-200);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1200;
  stroke-dashoffset: 1200;
  animation: drawLine 2s ease-out forwards;
}

@keyframes drawLine {
  to { stroke-dashoffset: 0; }
}

.data-point {
  fill: var(--accent-100);
  stroke: white;
  stroke-width: 2;
  opacity: 0;
  animation: fadeInPoints 0.5s ease-out 2s forwards;
}

@keyframes fadeInPoints {
  to { opacity: 1; }
}

/* 主内容网格 - PC优化 */
.main-content-grid-pc {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 32px;
  margin-bottom: 32px;
}

.sidebar-column, .main-column {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* 店铺卡片 */
.shop-card {
  padding: 20px;
}

.shop-carousel-modern {
  margin-bottom: 16px;
  border-radius: 12px;
  overflow: hidden;
}

/* 轮播图样式 */
:deep(.el-carousel) {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

:deep(.el-carousel__container) {
  height: 180px !important;
}

:deep(.el-carousel__indicators) {
  bottom: 8px;
}

:deep(.el-carousel__button) {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
}

:deep(.el-carousel__indicator.is-active button) {
  background: var(--el-color-primary);
}

.carousel-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.carousel-img:hover {
  transform: scale(1.02);
}

.shop-info-compact {
  display: flex;
  align-items: center;
  gap: 12px;
}

.shop-logo-round {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--primary-100);
}

.shop-text h3 {
  margin: 0 0 4px 0;
  font-size: 16px;
  font-weight: 800;
  color: var(--text-100);
}

.shop-text p {
  margin: 0;
  font-size: 12px;
  color: var(--text-200);
  opacity: 0.9;
  white-space: normal;
  word-break: break-word;
  line-height: 1.4;
}

.shop-name-pc {
  font-weight: 800;
}

.shop-address-pc,
.shop-desc-pc {
  margin-top: 2px;
}

.shop-logo-wrap {
  position: relative;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
}

.shop-logo-mask {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.45);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  opacity: 0;
  transition: opacity 0.2s;
}

.shop-logo-wrap:hover .shop-logo-mask {
  opacity: 1;
}

.carousel-hint {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-200);
  opacity: 0.8;
}

/* 推荐网格 */
.recommend-card {
  padding: 20px;
}

.recommend-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.recommend-item {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  aspect-ratio: 1;
}

.recommend-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}

.recommend-item:hover img {
  transform: scale(1.1);
}

.recommend-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.5));
  display: flex;
  align-items: flex-end;
  padding: 10px;
}

.recommend-badge {
  background: rgba(255, 255, 255, 0.9);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-100);
}

/* 管理模块组 */
.management-modules {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.module-card {
  padding: 20px;
  transition: all 0.3s ease;
}

.module-card:hover {
  transform: translateY(-2px);
}

.module-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.module-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-100);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s;
}

html.dark .module-title {
  color: #e5eaf3;
}

.module-icon {
  font-size: 20px;
  line-height: 1;
}

.settings-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: rgba(113, 196, 239, 0.15);
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.settings-icon:hover {
  background: var(--accent-100);
  transform: rotate(90deg);
}

.module-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-height: 36px;
}

.module-tag {
  padding: 6px 14px;
  border-radius: 16px;
  background: rgba(113, 196, 239, 0.15);
  color: var(--accent-200);
  font-size: 13px;
  cursor: pointer;
  border: 1px solid rgba(113, 196, 239, 0.3);
  transition: all 0.3s;
  white-space: nowrap;
}

html.dark .module-tag {
  background: rgba(91, 143, 249, 0.2);
  border: 1px solid rgba(91, 143, 249, 0.4);
  color: #5b8ff9;
}

.module-tag:hover {
  background: var(--accent-100);
  color: white;
  transform: translateY(-2px);
}

html.dark .module-tag:hover {
  background: rgba(91, 143, 249, 0.4);
  color: #ffffff;
}

.module-tag.more {
  background: rgba(200, 200, 200, 0.2);
  color: var(--text-200);
  cursor: default;
  border-color: rgba(200, 200, 200, 0.4);
}

.module-tag.more:hover {
  background: rgba(200, 200, 200, 0.3);
  color: var(--text-200);
  transform: none;
}

/* 辣度标签颜色 */
.module-tag.spice-0 { background: rgba(200, 200, 200, 0.15); color: #666; border-color: rgba(200, 200, 200, 0.4); }
.module-tag.spice-1 { background: rgba(255, 235, 59, 0.15); color: #f57f17; border-color: rgba(255, 235, 59, 0.4); }
.module-tag.spice-2 { background: rgba(255, 152, 0, 0.15); color: #e65100; border-color: rgba(255, 152, 0, 0.4); }
.module-tag.spice-3 { background: rgba(244, 67, 54, 0.15); color: #c62828; border-color: rgba(244, 67, 54, 0.4); }
.module-tag.spice-4 { background: rgba(183, 28, 28, 0.15); color: #b71c1c; border-color: rgba(183, 28, 28, 0.4); }

/* 口味标签颜色 */
.module-tag.flavor { background: rgba(156, 39, 176, 0.15); color: #7b1fa2; border-color: rgba(156, 39, 176, 0.4); }

/* 暗黑模式下的模块辣度标签 */
html.dark .module-tag.spice-0 { background: rgba(200, 200, 200, 0.25); color: #999; border-color: rgba(200, 200, 200, 0.5); }
html.dark .module-tag.spice-1 { background: rgba(255, 235, 59, 0.25); color: #ffeb3b; border-color: rgba(255, 235, 59, 0.5); }
html.dark .module-tag.spice-2 { background: rgba(255, 152, 0, 0.25); color: #ff9800; border-color: rgba(255, 152, 0, 0.5); }
html.dark .module-tag.spice-3 { background: rgba(244, 67, 54, 0.25); color: #f44336; border-color: rgba(244, 67, 54, 0.5); }
html.dark .module-tag.spice-4 { background: rgba(183, 28, 28, 0.25); color: #ff5252; border-color: rgba(183, 28, 28, 0.5); }

/* 暗黑模式下的模块口味标签 */
html.dark .module-tag.flavor { background: rgba(156, 39, 176, 0.25); color: #ba68c8; border-color: rgba(156, 39, 176, 0.5); }

/* 搜索卡片 */
.search-card {
  padding: 20px;
}

.search-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto auto;
  gap: 12px;
}

.glass-input, .glass-select {
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid rgba(113, 196, 239, 0.3);
  background: rgba(255, 255, 255, 0.6);
  color: var(--text-100);
  font-size: 14px;
  outline: none;
  transition: all 0.3s;
}

html.dark .glass-input,
html.dark .glass-select {
  background: rgba(40, 40, 40, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #e5eaf3;
}

.glass-input:focus, .glass-select:focus {
  border-color: var(--accent-100);
  background: rgba(255, 255, 255, 0.8);
}

html.dark .glass-input:focus,
html.dark .glass-select:focus {
  background: rgba(50, 50, 50, 0.9);
  border-color: #5b8ff9;
}

.glass-btn.primary {
  background: var(--accent-200);
  color: white;
  border-color: var(--accent-200);
}

.glass-btn.primary:hover {
  background: var(--accent-100);
  border-color: var(--accent-100);
}

/* 操作栏 */
.action-bar {
  display: flex;
  gap: 12px;
}

.glass-btn.warning {
  background: #ffc107;
  color: white;
  border-color: #ffc107;
}

.glass-btn.danger {
  background: #dc3545;
  color: white;
  border-color: #dc3545;
}

.glass-btn-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: none;
  background: rgba(113, 196, 239, 0.2);
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.glass-btn-icon:hover {
  background: var(--accent-100);
}

/* 批量提示 */
.batch-tip {
  padding: 16px;
  background: rgba(255, 193, 7, 0.1);
  border-color: rgba(255, 193, 7, 0.3);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s;
}

html.dark .batch-tip {
  background: rgba(255, 193, 7, 0.15);
  border-color: rgba(255, 193, 7, 0.4);
}

.batch-tip p {
  margin: 0;
  font-size: 14px;
  color: var(--text-100);
  transition: color 0.3s;
}

html.dark .batch-tip p {
  color: #e5eaf3;
}

.batch-actions {
  display: flex;
  gap: 8px;
}

.glass-btn-sm {
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid var(--bg-300);
  background: rgba(255, 255, 255, 0.7);
  color: var(--text-200);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s;
}

html.dark .glass-btn-sm {
  background: rgba(40, 40, 40, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #e5eaf3;
}

.glass-btn-sm:hover {
  background: var(--accent-100);
  color: white;
  border-color: var(--accent-100);
}

html.dark .glass-btn-sm:hover {
  background: rgba(91, 143, 249, 0.4);
  color: #ffffff;
  border-color: #5b8ff9;
}

.glass-btn-sm.danger {
  background: #dc3545;
  color: white;
  border-color: #dc3545;
}

.glass-btn-sm.full {
  width: 100%;
}

/* 菜品网格 - PC优化 */
.dishes-modern-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

@media (min-width: 1600px) {
  .dishes-modern-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (min-width: 1920px) {
  .dishes-modern-grid {
    grid-template-columns: repeat(5, 1fr);
  }
}

.dish-glass-card {
  background: rgba(255, 254, 251, 0.75);
  backdrop-filter: blur(15px);
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.068);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 16px 48px rgba(31, 38, 135, 0.3);
  position: relative;
}

html.dark .dish-glass-card {
  background: rgba(30, 30, 30, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
}

.dish-glass-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 48px rgba(31, 38, 135, 0.3);
}

html.dark .dish-glass-card:hover {
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.7);
}

.dish-glass-card.selected {
  border: 2px solid var(--accent-100);
  box-shadow: 0 0 20px rgba(113, 196, 239, 0.4);
}

.dish-glass-card.batch-active {
  cursor: pointer;
}

.batch-indicator {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 10;
  width: 24px;
  height: 24px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.batch-indicator input {
  cursor: pointer;
}

.dish-img-wrapper {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.dish-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}

.dish-glass-card:hover .dish-img {
  transform: scale(1.1);
}

.dish-hover-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  opacity: 0;
  transition: opacity 0.3s;
}

.dish-glass-card:hover .dish-hover-overlay {
  opacity: 1;
}

.overlay-btn {
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s;
}

.overlay-btn.primary {
  background: var(--accent-100);
  color: white;
}

.overlay-btn.danger {
  background: #dc3545;
  color: white;
}

.overlay-btn:hover {
  transform: scale(1.05);
}

.dish-content {
  padding: 16px;
}

.dish-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-100);
  margin: 0 0 12px 0;
  transition: color 0.3s;
}

html.dark .dish-title {
  color: #e5eaf3;
}

.dish-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.price-tag {
  font-size: 20px;
  font-weight: 700;
  color: #dc3545;
  transition: color 0.3s;
}

html.dark .price-tag {
  color: #ff6b6b;
}

.sales-tag {
  font-size: 13px;
  color: var(--text-200);
  opacity: 0.8;
  transition: color 0.3s;
}

html.dark .sales-tag {
  color: #909399;
}

.dish-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mini-tag {
  padding: 4px 10px;
  border-radius: 12px;
  background: rgba(113, 196, 239, 0.15);
  color: var(--accent-200);
  font-size: 12px;
  border: 1px solid rgba(113, 196, 239, 0.3);
  transition: all 0.3s;
}

html.dark .mini-tag {
  background: rgba(50, 50, 50, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #909399;
}

.mini-tag.spice-0 { background: rgba(200, 200, 200, 0.15); color: #666; }
.mini-tag.spice-1 { background: rgba(255, 235, 59, 0.15); color: #f57f17; }
.mini-tag.spice-2 { background: rgba(255, 152, 0, 0.15); color: #e65100; }
.mini-tag.spice-3 { background: rgba(244, 67, 54, 0.15); color: #c62828; }
.mini-tag.spice-4 { background: rgba(183, 28, 28, 0.15); color: #b71c1c; }
.mini-tag.flavor { background: rgba(156, 39, 176, 0.15); color: #7b1fa2; }

/* 暗黑模式下的辣度和口味标签 */
html.dark .mini-tag.spice-0 { background: rgba(200, 200, 200, 0.25); color: #999; }
html.dark .mini-tag.spice-1 { background: rgba(255, 235, 59, 0.25); color: #ffeb3b; }
html.dark .mini-tag.spice-2 { background: rgba(255, 152, 0, 0.25); color: #ff9800; }
html.dark .mini-tag.spice-3 { background: rgba(244, 67, 54, 0.25); color: #f44336; }
html.dark .mini-tag.spice-4 { background: rgba(183, 28, 28, 0.25); color: #ff5252; }
html.dark .mini-tag.flavor { background: rgba(156, 39, 176, 0.25); color: #ba68c8; }

/* 分页 */
.pagination-card {
  padding: 20px;
}

html.dark .pagination-card {
  background: rgba(30, 30, 30, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.pagination-modern {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.page-btn {
  padding: 10px 20px;
  border-radius: 10px;
  border: 1px solid var(--bg-300);
  background: rgba(255, 255, 255, 0.7);
  color: var(--text-100);
  cursor: pointer;
  transition: all 0.3s;
}

html.dark .page-btn {
  background: rgba(40, 40, 40, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #e5eaf3;
}

.page-btn:hover:not(:disabled) {
  background: var(--accent-100);
  color: white;
  border-color: var(--accent-100);
}

.page-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-info {
  font-size: 14px;
  color: var(--text-200);
  transition: color 0.3s;
}

html.dark .page-info {
  color: #909399;
}

html.dark .page-info strong {
  color: #5b8ff9;
}

.page-info strong {
  color: var(--accent-200);
  font-size: 16px;
}


/* 对话框样式 */
.url-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.url-item {
  display: flex;
  gap: 10px;
  align-items: center;
}

.remove-btn, .remove-btn-sm {
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  background: #dc3545;
  color: white;
  cursor: pointer;
  transition: all 0.3s;
}

.remove-btn:hover, .remove-btn-sm:hover {
  background: #c82333;
}

.add-btn {
  padding: 10px 20px;
  border-radius: 10px;
  border: 1px dashed var(--accent-100);
  background: rgba(113, 196, 239, 0.1);
  color: var(--accent-200);
  cursor: pointer;
  transition: all 0.3s;
}

.add-btn:hover {
  background: rgba(113, 196, 239, 0.2);
  border-color: var(--accent-200);
}

.manage-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.manage-row {
  display: flex;
  gap: 10px;
  align-items: center;
}

/* 实体弹窗样式 */
:deep(.el-dialog.glass-dialog) {
  background: #ffffff !important;
  border-radius: 24px !important;
  border: 1px solid rgba(0, 0, 0, 0.05) !important;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.1),
    0 0 60px rgba(113, 196, 239, 0.05) !important;
  overflow: hidden;
}

html.dark :deep(.el-dialog.glass-dialog) {
  background: #1e1e1e !important;
  border: 1px solid rgba(255, 255, 255, 0.05) !important;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.4),
    0 0 60px rgba(113, 196, 239, 0.05) !important;
}

:deep(.glass-dialog .el-dialog__header) {
  background: #f1f5f9 !important; /* Slightly darker gray to separate header */
  padding: 20px 24px !important;
  margin: 0 !important;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08); /* Stronger separator */
}

html.dark :deep(.glass-dialog .el-dialog__header) {
  background: #1a1a1a !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

:deep(.glass-dialog .el-dialog__footer) {
  background: #f1f5f9 !important; /* Match header */
  padding: 16px 24px 20px !important;
  border-top: 1px solid rgba(0, 0, 0, 0.08); /* Stronger separator */
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

html.dark :deep(.glass-dialog .el-dialog__footer) {
  background: #1a1a1a !important;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

/* 优化弹窗内表单样式 */
:deep(.glass-dialog .el-form-item__label) {
  color: var(--text-200);
  font-weight: 500;
}

:deep(.glass-dialog .el-input__wrapper),
:deep(.glass-dialog .el-textarea__inner) {
  background: #f8fafc !important;
  border-radius: 8px !important;
  box-shadow: none !important;
  border: 1px solid rgba(0, 0, 0, 0.1) !important;
  transition: all 0.3s;
}

:deep(.glass-dialog .el-input__wrapper:hover),
:deep(.glass-dialog .el-textarea__inner:hover) {
  border-color: var(--accent-100) !important;
  background: #ffffff !important;
}

:deep(.glass-dialog .el-input__wrapper.is-focus),
:deep(.glass-dialog .el-textarea__inner:focus) {
  background: #ffffff !important;
  border-color: var(--accent-200) !important;
  box-shadow: 0 0 0 3px rgba(113, 196, 239, 0.2) !important;
}

html.dark :deep(.glass-dialog .el-input__wrapper),
html.dark :deep(.glass-dialog .el-textarea__inner) {
  background: #252525 !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
}

html.dark :deep(.glass-dialog .el-input__wrapper:hover),
html.dark :deep(.glass-dialog .el-textarea__inner:hover) {
  background: #2a2a2a !important;
}

html.dark :deep(.glass-dialog .el-input__wrapper.is-focus),
html.dark :deep(.glass-dialog .el-textarea__inner:focus) {
  background: #2a2a2a !important;
}

:deep(.glass-dialog .el-select .el-input__wrapper) {
  background: #f8fafc !important;
}

html.dark :deep(.glass-dialog .el-select .el-input__wrapper) {
  background: #252525 !important;
}

/* 优化弹窗按钮样式 */
.dialog-btn {
  /* ... existing basic style ... */
  padding: 12px 28px;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  background: #ffffff;
  color: var(--text-100);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
}

/* ... existing hover ... */

.dialog-btn.primary {
  background: #e0f2fe; /* Light blue background */
  border: 1px solid #bae6fd;
  color: #0284c7; /* Dark blue text */
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.15);
}

.dialog-btn.primary:hover {
  background: #bae6fd;
  box-shadow: 0 6px 16px rgba(2, 132, 199, 0.25);
}

html.dark .dialog-btn.primary {
  background: rgba(2, 132, 199, 0.2);
  border: 1px solid rgba(2, 132, 199, 0.4);
  color: #38bdf8;
}

html.dark .dialog-btn.primary:hover {
  background: rgba(2, 132, 199, 0.3);
}

/* 弹窗遮罩层优化 */
:deep(.el-overlay) {
  background: rgba(0, 0, 0, 0.4) !important;
  backdrop-filter: blur(4px);
}

/* 弹窗进入/离开动画 */
:deep(.el-dialog) {
  animation: dialogFadeIn 0.3s ease-out;
}

@keyframes dialogFadeIn {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* 响应式设计 */
@media (max-width: 1400px) {
  .main-content-grid-pc {
    grid-template-columns: 300px 1fr;
  }
  
  .management-modules {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
}

@media (max-width: 1200px) {
  .glass-container {
    padding: 30px;
  }
  
  .main-content-grid-pc {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  
  .management-modules {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .search-grid {
    grid-template-columns: 1fr 1fr 1fr;
  }
  
  .dishes-modern-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }
}

@media (max-width: 992px) {
  .management-modules {
    grid-template-columns: 1fr;
  }
  
  .search-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .dishes-glassmorphism {
    padding: 0;
    min-height: auto;
  }
  
  .glass-container {
    padding: 16px;
    margin: 0;
    border-radius: 0;
  }
  
  .page-header {
    margin-bottom: 20px;
  }
  
  .page-title {
    font-size: 24px;
  }
  
  .page-subtitle {
    font-size: 13px;
  }
  
  .icon-title {
    width: 28px;
    height: 28px;
  }
  
  /* 隐藏PC端的侧边栏布局 */
  .main-content-grid-pc {
    display: none !important;
  }
  
  /* 显示移动端布局 */
  .main-content-mobile {
    display: block !important;
  }
  
  .search-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  .dishes-modern-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  
  .action-bar {
    flex-direction: column;
    gap: 12px;
  }
  
  .action-bar .glass-btn {
    width: 100%;
  }
  
  .recommend-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  /* 卡片优化 */
  .glass-card {
    padding: 16px;
    border-radius: 16px;
  }
  
  .card-header-modern {
    margin-bottom: 12px;
  }
  
  .card-title {
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .glass-container {
    padding: 12px;
  }
  
  .page-title {
    font-size: 20px;
  }
  
  .page-subtitle {
    font-size: 12px;
  }
  
  .icon-title {
    width: 24px;
    height: 24px;
  }
  
  .dishes-modern-grid {
    gap: 12px;
  }
  
  .glass-card {
    padding: 12px;
  }
  
  .card-title {
    font-size: 14px;
  }
  
  /* 按钮优化 */
  .glass-btn {
    padding: 10px 16px;
    font-size: 13px;
  }
  
  /* 输入框优化 */
  :deep(.el-input__inner) {
    font-size: 14px;
  }
  
  :deep(.el-select) {
    font-size: 14px;
  }
}

/* 移动端卡片优化 */
@media (max-width: 768px) {
  .dish-card {
    border-radius: 16px;
  }
  
  .module-card {
    padding: 16px;
  }
  
  .stats-cards {
    gap: 12px;
  }
}

/* 移动端对话框优化 */
@media (max-width: 768px) {
  :deep(.el-dialog) {
    width: 95% !important;
    margin-top: 5vh !important;
  }
  
  :deep(.el-dialog__body) {
    padding: 16px;
  }
}

/* 移动端样式 */
.main-content-mobile {
  padding: 0 12px 80px;
  max-width: 100%;
  margin: 0 auto;
}

/* 移动端工具栏 */
.mobile-toolbar {
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 12px 0;
  margin-bottom: 16px;
  position: sticky;
  top: 0;
  background: rgba(255, 254, 251, 0.9);
  backdrop-filter: blur(10px);
  z-index: 10;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

html.dark .mobile-toolbar {
  background: rgba(30, 30, 30, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.mobile-toolbar .el-button {
  flex: 1;
  max-width: 120px;
  border-radius: 20px;
  font-weight: 500;
  transition: all 0.3s;
}

/* 店铺形象编辑 */
.shop-edit-mobile {
  margin-bottom: 16px;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

/* 头部背景 */
.profile-header {
  position: relative;
  height: 200px;
  overflow: visible; /* 允许头像向下溢出显示 */
}

.profile-background-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-header-overlay {
  position: absolute;
  top: 16px;
  right: 16px;
}

/* 头像区域 */
.avatar-container {
  position: absolute;
  left: 50%;
  bottom: -40px;
  transform: translateX(-50%);
  text-align: center;
  z-index: 2;
}

.profile-avatar {
  border: 3px solid white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.change-avatar-icon {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 28px;
  height: 28px;
  background: var(--el-color-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  border: 2px solid white;
  cursor: pointer;
}

/* 店铺信息 */
.shop-info {
  margin-top: 50px;
  padding: 0 16px 16px;
  text-align: center;
}

.shop-name {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}


/* 轮播图区域 */
.carousel-section {
  padding: 0 16px 16px;
  margin-top: 16px;
  border-top: 1px solid var(--el-border-color-light);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-header h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.carousel-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.carousel-item {
  position: relative;
  height: 0;
  padding-bottom: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: var(--el-fill-color-light);
}

.carousel-item.add-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--el-text-color-secondary);
  border: 1px dashed var(--el-border-color);
  cursor: pointer;
  transition: all 0.3s;
}

.carousel-item.add-item:hover {
  color: var(--el-color-primary);
  border-color: var(--el-color-primary);
}

.carousel-item.add-item .el-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.carousel-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel-item-actions {
  position: absolute;
  top: 4px;
  right: 4px;
}

/* 轮播图说明（移动端网格） */
.carousel-text {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 6px 8px;
  font-size: 12px;
  color: #fff;
  background: linear-gradient(transparent, rgba(0,0,0,0.65));
  pointer-events: none;
}

/* 轮播图说明（PC端 el-carousel 内） */
.carousel-text-pc {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 8px 10px;
  font-size: 13px;
  color: #fff;
  background: linear-gradient(transparent, rgba(0,0,0,0.65));
  pointer-events: none;
}

.preview-text {
  margin-top: 10px;
  font-size: 14px;
  color: var(--el-text-color-regular);
}

/* 分类图标上传/预览 */
.category-icon-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}

.category-icon-preview {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  border: 1px solid var(--el-border-color);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--el-fill-color-light);
  cursor: pointer;
}

.category-icon-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.category-icon-empty {
  font-size: 12px;
  color: var(--el-text-color-secondary);
  padding: 0 6px;
  text-align: center;
}

.category-icon-preview.pc {
  width: 40px;
  height: 40px;
  flex: 0 0 40px;
}

/* 推荐菜品 */
.recommend-mobile {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.recommend-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.recommend-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.recommend-grid-mobile {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  text-align: center;
}

.recommend-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.recommend-dish-name {
  margin-top: 8px;
  font-size: 12px;
  color: var(--el-text-color-regular);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
}

.no-recommend {
  grid-column: 1 / -1;
  padding: 12px 0;
  text-align: center;
  color: var(--el-text-color-regular);
  opacity: 0.75;
  font-size: 13px;
}

/* 菜品卡片（移动端：固定两列 + 固定中缝） */
.dish-grid-mobile {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 10px; /* row-gap / column-gap（中缝固定 10px） */
  margin-bottom: 16px;
  padding: 0 2px;
}

.dish-card-mobile {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
  border: 1px solid var(--el-border-color-light);
  width: 100%;
}

.dish-card-mobile:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.dish-image {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 12px 12px 0 0;
}

/* 菜品图片：固定高度 + 按比例缩放裁切（统一展示） */
.dish-image {
  height: 140px; /* 固定高度：你可以按需要调 120/140/160 */
}

.dish-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover; /* 按比例缩放并裁切，保证不变形 */
  object-position: center;
  transition: transform 0.3s;
}

.dish-sales {
  position: absolute;
  bottom: 8px;
  left: 8px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
}

.dish-edit-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  opacity: 0;
  transition: opacity 0.3s;
}

.dish-card-mobile:hover .dish-edit-overlay {
  opacity: 1;
}

.dish-info {
  padding: 12px;
}

.dish-name {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dish-desc {
  margin: 0 0 8px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  height: 36px;
  line-height: 1.5;
}

.dish-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}

.dish-price {
  font-size: 16px;
  font-weight: 700;
  color: var(--el-color-danger);
}

.dish-tags {
  display: flex;
  gap: 4px;
}

/* 暗黑模式适配 */
html.dark {
  .shop-edit-mobile,
  .recommend-mobile,
  .dish-card-mobile {
    background: var(--el-bg-color-overlay);
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
  }
  
  .carousel-item.add-item {
    background: var(--el-fill-color-dark);
    border-color: var(--el-border-color-dark);
  }
}

/* 推荐菜品 */
.recommend-mobile {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

html.dark .recommend-mobile {
  background: #1e1e1e;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
}

.recommend-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.recommend-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-100);
}

html.dark .recommend-header h3 {
  color: #e5eaf3;
}

.recommend-scroll {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 8px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.recommend-scroll::-webkit-scrollbar {
  display: none;
}

.recommend-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
  width: 80px;
  text-align: center;
}

.recommend-dish-name {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-200);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
}

/* 分类管理 */
.category-mobile {
  /* 浮动/弹性布局：三个卡片固定一行，每个约33% */
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.category-card {
  width: 33.3333%;
}

.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: white;
  border-radius: 12px;
  padding: 8px 4px;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
  width: 33.3333%;
}

html.dark .category-card {
  background: #1e1e1e;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.category-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.category-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(113, 196, 239, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--accent-200);
  font-size: 18px;
}

.category-icon.spicy {
  background: rgba(244, 67, 54, 0.1);
  color: #f44336;
}

.category-icon.flavor {
  background: rgba(156, 39, 176, 0.1);
  color: #9c27b0;
}

.category-content {
  width: 100%;
  text-align: center;
}

.category-content h4 {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-100);
  line-height: 1.2;
  white-space: nowrap;
}

.category-content p {
  margin: 2px 0 0;
  font-size: 11px;
  color: var(--text-200);
  opacity: 0.8;
  line-height: 1.2;
  white-space: nowrap;
}


.edit-icon {
  position: absolute;
  top: 8px;
  right: 8px;
  color: var(--text-200);
  font-size: 14px;
  opacity: 0.6;
  transition: opacity 0.3s;
}

.category-card:hover .edit-icon {
  opacity: 1;
}

/* 菜品管理 */
.dish-management-mobile {
  margin-bottom: 24px;
}

.dish-toolbar-mobile {
  margin-bottom: 16px;
}

/* 导航条1：搜索 */
.mobile-search-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

/* 导航条2：分类/辣度/口味 */
.mobile-filter-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap; /* 屏幕太窄时自动换行 */
}

.search-input {
  flex: 1 1 160px;
  min-width: 140px;
  margin-bottom: 0;
}

.search-input .el-input__wrapper {
  border-radius: 20px;
  padding: 0 12px;
  height: 36px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

html.dark .search-input .el-input__wrapper {
  background: #1e1e1e;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.search-suffix-icon {
  cursor: pointer;
  color: var(--el-text-color-placeholder);
  transition: color 0.2s;
}

.search-suffix-icon:hover {
  color: var(--el-color-primary);
}

.filter-select {
  flex: 1 1 80px; /* 进一步缩小基础宽度 */
  min-width: 80px;
}

.add-dish-inline-btn {
  flex-shrink: 0;
  margin-right: 8px;
  border-radius: 20px;
}

.filter-select .el-input__wrapper {
  border-radius: 20px;
  padding: 0 12px;
  height: 36px; /* 缩小高度 */
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

html.dark .filter-select .el-input__wrapper {
  background: #1e1e1e;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

/* 菜品网格（移动端：固定两列 + 固定中缝） */
.dish-grid-mobile {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 10px; /* row-gap / column-gap（中缝固定 10px） */
  margin-bottom: 16px;
  padding: 0 2px; /* 防止最边缘贴边 */
}

/* 容器左右留白，视觉更舒展 */
.dish-management-mobile {
  padding: 0;
}


.dish-card-mobile {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

html.dark .dish-card-mobile {
  background: #1e1e1e;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.dish-card-mobile.editable {
  cursor: pointer;
}

.dish-card-mobile:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.dish-image {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 12px 12px 0 0;
}

/* 图片统一尺寸：固定高度 + 按比例缩放裁切（统一展示） */
.dish-image {
  height: 140px;
}

.dish-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.3s;
}

.dish-card-mobile:hover .dish-image img {
  transform: scale(1.05);
}

.dish-edit-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.dish-card-mobile:hover .dish-edit-overlay {
  opacity: 1;
}

.dish-edit-overlay .el-icon {
  color: white;
  font-size: 24px;
  background: var(--accent-200);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dish-info {
  padding: 12px;
}

.dish-name {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-100);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dish-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.dish-price {
  font-size: 16px;
  font-weight: 700;
  color: #dc3545;
}

.dish-desc {
  margin: 8px 0 0;
  font-size: 12px;
  color: var(--text-200);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  height: 36px;
  line-height: 1.5;
}

/* 添加菜品按钮 */
.add-dish-btn {
  position: fixed;
  bottom: 80px;
  right: 20px;
  z-index: 99;
  background: var(--accent-200);
  color: white;
  border: none;
  border-radius: 50px;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  transition: all 0.3s;
}

.add-dish-btn:hover {
  background: var(--accent-100);
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.add-dish-btn .el-icon {
  margin-right: 6px;
  font-size: 16px;
}

/* 分页 */
.pagination-mobile {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

/* 暗黑模式适配 */
html.dark {
  --el-bg-color: #1e1e1e;
  --el-text-color-primary: #e5eaf3;
  --el-text-color-regular: #c0c4cc;
  --el-text-color-secondary: #909399;
  --el-border-color-light: #2d2d2d;
  --el-border-color-lighter: #2d2d2d;
  --el-fill-color-light: #2d2d2d;
  --el-fill-color-lighter: #2d2d2d;
  --el-bg-color-overlay: #1e1e1e;
  --el-color-primary: #5b8ff9;
  --el-color-primary-light-3: #3a6fd9;
  --el-color-primary-light-5: #1a56b9;
  --el-color-primary-light-7: #0d3c8c;
  --el-color-primary-light-8: #092c6a;
  --el-color-primary-light-9: #051c47;
}

/* 响应式设计 - 小屏幕优化 */
@media (max-width: 480px) {
  .main-content-mobile {
    padding: 0 8px 80px;
  }
  
  .category-mobile {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  
  .category-card {
    display: flex;
    align-items: center;
    padding: 12px;
    text-align: left;
  }
  
  .category-icon {
    margin: 0 12px 0 0;
    flex-shrink: 0;
  }
  
  .category-content {
    flex: 1;
  }
  
  .edit-icon {
    position: static;
    margin-left: auto;
  }
  
    /* 438 宽度也要保持一行 2 个：这里不要再改成单列 */
  .dish-grid-mobile {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 10px; /* row-gap / column-gap（中缝固定 10px） */
  }

  .dish-card-mobile {
    margin-bottom: 0;
  }
  
  .filter-group {
    flex-direction: column;
  }
  
  .filter-select {
    width: 100%;
  }
  
  .add-dish-btn {
    bottom: 70px;
    right: 16px;
    padding: 10px 16px;
    font-size: 13px;
  }
  
  .add-dish-btn .el-icon {
    margin-right: 4px;
  }
}

/* =========================
   图片选择抽屉（底部）
   ========================= */
.image-picker-drawer :deep(.el-drawer__body) {
  padding: 0;
}

.image-picker-sheet {
  padding: 12px 12px 18px;
  background: var(--el-bg-color, #fff);
}

.sheet-title {
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  padding: 8px 0 12px;
}

.sheet-actions {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  margin-bottom: 10px;
}

.sheet-btn {
  width: 100%;
  height: 44px;
  border-radius: 12px;
  border: 1px solid var(--el-border-color, rgba(0,0,0,0.08));
  background: var(--el-fill-color-blank, #fff);
  color: var(--el-text-color-primary);
  font-size: 14px;
  cursor: pointer;
}

.sheet-btn.primary {
  background: var(--el-color-primary);
  border-color: var(--el-color-primary);
  color: #fff;
}

.hidden-file-input {
  position: absolute;
  left: -99999px;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.sheet-header {
  position: relative;
  padding: 6px 0 12px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.sheet-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.sheet-close {
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--el-text-color-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.sheet-close:hover {
  background: var(--el-fill-color-light);
}

.shop-name {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.shop-desc {
  font-size: 13px;
  color: var(--el-text-color-secondary);
  margin-top: 4px;
  padding: 0 16px;
}

.shop-profile-dialog .el-dialog__body {
  padding-top: 24px;
}

/* =========================
   移动端 Bottom Sheet 优化
   ========================= */
.mobile-sheet :deep(.el-drawer__body) {
  padding: 0;
  background: var(--el-bg-color, #fff);
  border-radius: 18px 18px 0 0;
  overflow: hidden;
}

.mobile-sheet-header {
  position: sticky;
  top: 0;
  z-index: 2;
  background: var(--el-bg-color, #fff);
  padding: 14px 12px 10px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.mobile-sheet-header::before {
  content: '';
  display: block;
  width: 44px;
  height: 4px;
  border-radius: 999px;
  background: rgba(0,0,0,0.18);
  margin: 0 auto 10px;
}

.mobile-sheet-title {
  display: block;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.mobile-sheet-close {
  position: absolute;
  right: 10px;
  top: 24px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: var(--el-fill-color-light);
  color: var(--el-text-color-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-sheet-body {
  padding: 12px 12px 0;
  max-height: calc(78vh - 150px);
  overflow: auto;
}

.mobile-sheet :deep(.el-form-item) {
  margin-bottom: 12px;
}

.mobile-sheet :deep(.el-form-item__label) {
  font-size: 13px;
  color: var(--el-text-color-regular);
}

.mobile-sheet-footer {
  position: sticky;
  bottom: 0;
  z-index: 2;
  background: var(--el-bg-color, #fff);
  padding: 12px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.mobile-sheet-btn {
  height: 44px;
  border-radius: 12px;
  font-weight: 600;
}

/* =========================
   移动端管理列表（列表风）
   ========================= */
.mobile-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 12px;
}

.mobile-list-item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid var(--el-border-color-lighter);
  background: var(--el-bg-color, #fff);
}

.mobile-list-item-main {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.mobile-list-input :deep(.el-input__wrapper),
.mobile-list-input :deep(.el-input-number .el-input__wrapper) {
  border-radius: 10px;
}

.mobile-list-delete {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: none;
  background: var(--el-fill-color-light);
  color: var(--el-color-danger);
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-list-delete:active {
  transform: scale(0.98);
}

.mobile-list-item-main :deep(.el-input-number) {
  width: 100%;
}

.mobile-rate {
  padding: 4px 0;
}

.mobile-rate :deep(.el-rate__icon) {
  font-size: 22px;
}

/* 菜品图片上传块 */
.dish-image-upload {
  width: 100%;
}

.dish-preview {
  width: 100%;
  height: 160px;
  border-radius: 12px;
  object-fit: cover;
  border: 1px solid var(--el-border-color-lighter);
  background: var(--el-fill-color-light);
}

.dish-preview.empty {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

/* =========================
   PC端：店铺编辑弹窗轮播缩略图（更小）
   ========================= */
.carousel-edit-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.carousel-edit-item {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 12px;
  align-items: start;
}

.carousel-thumb {
  width: 72px;
  height: 48px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--el-border-color-lighter);
  background: var(--el-fill-color-light);
  position: relative;
  cursor: pointer;
}

.thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.thumb-empty {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--el-text-color-secondary);
}

.thumb-actions {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,0.25);
  opacity: 0;
  transition: opacity 0.15s;
}

.carousel-thumb:hover .thumb-actions {
  opacity: 1;
}

.carousel-url {
  display: flex;
  gap: 10px;
  align-items: center;
}

.carousel-url :deep(.el-input) {
  flex: 1;
}

.carousel-add {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.carousel-add .add-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* PC端轮播预览弹窗图片限制 */
.preview-full-img {
  width: 100%;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 12px;
}

.preview-controls {
  margin-top: 12px;
  display: flex;
  justify-content: center;
  gap: 12px;
}
</style>
