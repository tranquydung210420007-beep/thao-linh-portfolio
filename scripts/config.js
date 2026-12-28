/* ==========================================================================
   Google Sites & Standalone Router Config
   Chỉnh `googleSitesBase` một lần duy nhất nếu bạn đổi URL Google Sites!
   Khi nhúng Full-page Embed vào Google Sites, mọi nút chuyển trang tự động
   mở đúng trang Google Sites đích bằng target="_top".
   ========================================================================== */
window.PORTFOLIO_CONFIG = {
  googleSitesBase: 'https://sites.google.com/view/digitalportfolio-inhththolinh',
  pages: {
    home: {
      local: 'index.html',
      gsPath: '/gi%E1%BB%9Bi-thi%E1%BB%87u',
      label: 'Giới thiệu'
    },
    'du-an': {
      local: 'du-an.html',
      gsPath: '/d%E1%BB%B1-%C3%A1n',
      label: 'Dự án'
    },
    'bai-1': {
      local: 'bai-1.html',
      gsPath: '/d%E1%BB%B1-%C3%A1n/b%C3%A0i-1-qu%E1%BA%A3n-l%C3%BD-t%E1%BB%87p-v%C3%A0-th%C6%B0-m%E1%BB%A5c',
      label: 'Bài 1: Quản lý tệp & thư mục'
    },
    'bai-2': {
      local: 'bai-2.html',
      gsPath: '/d%E1%BB%B1-%C3%A1n/b%C3%A0i-2-t%C3%ACm-ki%E1%BA%BFm-v%C3%A0-%C4%91%C3%A1nh-gi%C3%A1-th%C3%B4ng-tin',
      label: 'Bài 2: Tìm kiếm & đánh giá thông tin'
    },
    'bai-3': {
      local: 'bai-3.html',
      gsPath: '/d%E1%BB%B1-%C3%A1n/b%C3%A0i-3-vi%E1%BA%BFt-prompt-hi%E1%BB%87u-qu%E1%BA%A3',
      label: 'Bài 3: Viết Prompt hiệu quả'
    },
    'bai-4': {
      local: 'bai-4.html',
      gsPath: '/d%E1%BB%B1-%C3%A1n/b%C3%A0i-4-h%E1%BB%A3p-t%C3%A1c-tr%E1%BB%B1c-tuy%E1%BA%BFn',
      label: 'Bài 4: Hợp tác trực tuyến'
    },
    'bai-5': {
      local: 'bai-5.html',
      gsPath: '/d%E1%BB%B1-%C3%A1n/b%C3%A0i-5-s%C3%A1ng-t%E1%BA%A1o-n%E1%BB%99i-dung-v%E1%BB%9Bi-ai',
      label: 'Bài 5: Sáng tạo nội dung với AI'
    },
    'bai-6': {
      local: 'bai-6.html',
      gsPath: '/d%E1%BB%B1-%C3%A1n/b%C3%A0i-6-ai-c%C3%B3-tr%C3%A1ch-nhi%E1%BB%87m',
      label: 'Bài 6: AI có trách nhiệm'
    },
    'tong-ket': {
      local: 'tong-ket.html',
      gsPath: '/t%E1%BB%95ng-k%E1%BA%BFt',
      label: 'Tổng kết'
    }
  }
};
