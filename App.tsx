import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Blog from './pages/Blog';
import Algorithms from './pages/Algorithms';
import Resources from './pages/Resources';
import { ViewState, BlogPost, ResourceFile, Algorithm } from './types';

// Mock Data
const INITIAL_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '深入理解 Big O 复杂度',
    excerpt: '时间复杂度对于编写高效算法至关重要。在这篇文章中，我们将深入探讨 O(n)、O(log n) 和 O(n^2)。',
    content: '完整内容...',
    date: '10月12日',
    tags: ['算法', 'CS101']
  },
  {
    id: '2',
    title: '我的 React 开发环境配置',
    excerpt: 'VS Code 插件推荐、终端美化技巧，以及 2024 年最适合写代码的字体。',
    content: '完整内容...',
    date: '10月15日',
    tags: ['效率', '工具']
  },
  {
    id: '3',
    title: '为什么我转向 Tailwind CSS',
    excerpt: '起初觉得原子类 CSS 很混乱，但用过之后真香。这里是它征服我的理由。',
    content: '完整内容...',
    date: '10月20日',
    tags: ['CSS', '前端']
  }
];

const INITIAL_ALGOS: Algorithm[] = [
  {
    id: 'jiangly-1',
    name: 'Jiangly 通用模板 (Base Template)',
    language: 'C++',
    difficulty: 'Medium',
    code: `#include <bits/stdc++.h>

using i64 = long long;

void solve() {
    int n;
    std::cin >> n;
    
    std::vector<int> a(n);
    for (int i = 0; i < n; i++) {
        std::cin >> a[i];
    }
    
    // 在这里编写解题逻辑
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    
    int t;
    std::cin >> t;
    
    while (t--) {
        solve();
    }
    
    return 0;
}`,
    description: '这是 competitive programming 大神 jiangly 常用的 C++ 基础模板。包含 fast I/O 设置，i64 类型别名，以及标准的 solve() 函数结构，适用于 Codeforces 等平台的算法竞赛。'
  },
  {
    id: 'jiangly-2',
    name: '并查集 (DSU) - Jiangly Style',
    language: 'C++',
    difficulty: 'Easy',
    code: `struct DSU {
    std::vector<int> f, siz;
    
    DSU(int n) : f(n), siz(n, 1) {
        std::iota(f.begin(), f.end(), 0);
    }
    
    int leader(int x) {
        while (x != f[x]) {
            x = f[x] = f[f[x]];
        }
        return x;
    }
    
    bool same(int x, int y) {
        return leader(x) == leader(y);
    }
    
    bool merge(int x, int y) {
        x = leader(x);
        y = leader(y);
        if (x == y) return false;
        siz[x] += siz[y];
        f[y] = x;
        return true;
    }
    
    int size(int x) {
        return siz[leader(x)];
    }
};`,
    description: '封装良好的并查集（Disjoint Set Union）结构体。包含路径压缩（Path Compression）和按大小合并（Union by Size）优化。'
  },
  {
    id: 'kuangbin-str-1',
    name: 'KMP 算法 (kuangbin)',
    language: 'C++',
    difficulty: 'Medium',
    code: `/*
 * next[] 的含义：x[i-next[i]...i-1]=x[0...next[i]-1]
 * next[i] 为满足 x[i-z...i-1]=x[0...z-1] 的最大 z 值（就是 x 的自身匹配）
 */
void kmp_pre(char x[], int m, int next[]) {
    int i, j;
    j = next[0] = -1;
    i = 0;
    while (i < m) {
        while (-1 != j && x[i] != x[j]) j = next[j];
        next[++i] = ++j;
    }
}

/*
 * kmpNext[i] 的意思:next'[i]=next[next[...[next[i]]]](直到 next'[i]<0 或者 x[next'[i]]!=x[i])
 * 这样的预处理可以快一些
 */
void preKMP(char x[], int m, int kmpNext[]) {
    int i, j;
    j = kmpNext[0] = -1;
    i = 0;
    while (i < m) {
        while (-1 != j && x[i] != x[j]) j = kmpNext[j];
        if (x[++i] == x[++j]) kmpNext[i] = kmpNext[j];
        else kmpNext[i] = j;
    }
}

/*
 * 返回 x 在 y 中出现的次数，可以重叠
 */
int next[10010];
int KMP_Count(char x[], int m, char y[], int n) { // x 是模式串，y 是主串
    int i, j;
    int ans = 0;
    // preKMP(x,m,next);
    kmp_pre(x, m, next);
    i = j = 0;
    while (i < n) {
        while (-1 != j && y[i] != x[j]) j = next[j];
        i++; j++;
        if (j >= m) {
            ans++;
            j = next[j];
        }
    }
    return ans;
}`,
    description: '经典的 KMP 字符串匹配算法，包含 next 数组的两种预处理方式以及统计子串出现次数的实现。'
  },
  {
    id: 'kuangbin-str-2',
    name: 'Manacher 最长回文子串 (kuangbin)',
    language: 'C++',
    difficulty: 'Medium',
    code: `const int MAXN = 110010;
char Ma[MAXN * 2];
int Mp[MAXN * 2];

void Manacher(char s[], int len) {
    int l = 0;
    Ma[l++] = '$';
    Ma[l++] = '#';
    for (int i = 0; i < len; i++) {
        Ma[l++] = s[i];
        Ma[l++] = '#';
    }
    Ma[l] = 0;
    int mx = 0, id = 0;
    for (int i = 0; i < l; i++) {
        Mp[i] = mx > i ? min(Mp[2 * id - i], mx - i) : 1;
        while (Ma[i + Mp[i]] == Ma[i - Mp[i]]) Mp[i]++;
        if (i + Mp[i] > mx) {
            mx = i + Mp[i];
            id = i;
        }
    }
}
/*
 * abaaba
 * i: 0 1 2 3 4 5 6 7 8 9 10 11 12 13
 * Ma[i]: $ # a # b # a # a # b # a #
 * Mp[i]: 1 1 2 1 4 1 2 7 2 1 4 1 2 1
 */`,
    description: 'Manacher 算法，用于在 O(n) 时间复杂度内求出字符串的最长回文子串长度。'
  },
  {
    id: 'kuangbin-graph-1',
    name: 'Tarjan 强连通分量 (kuangbin)',
    language: 'C++',
    difficulty: 'Hard',
    code: `/*
 * Tarjan 算法
 * 复杂度 O(N+M)
 */
const int MAXN = 20010; // 点数
const int MAXM = 50010; // 边数

struct Edge {
    int to, next;
} edge[MAXM];

int head[MAXN], tot;
int Low[MAXN], DFN[MAXN], Stack[MAXN], Belong[MAXN]; // Belong 数组的值是 1 ~ scc
int Index, top;
int scc; // 强连通分量的个数
bool Instack[MAXN];
int num[MAXN]; // 各个强连通分量包含点的个数，数组编号 1 ~ scc

void addedge(int u, int v) {
    edge[tot].to = v; edge[tot].next = head[u]; head[u] = tot++;
}

void Tarjan(int u) {
    int v;
    Low[u] = DFN[u] = ++Index;
    Stack[top++] = u;
    Instack[u] = true;
    for (int i = head[u]; i != -1; i = edge[i].next) {
        v = edge[i].to;
        if (!DFN[v]) {
            Tarjan(v);
            if (Low[u] > Low[v]) Low[u] = Low[v];
        } else if (Instack[v] && Low[u] > DFN[v]) {
            Low[u] = DFN[v];
        }
    }
    if (Low[u] == DFN[u]) {
        scc++;
        do {
            v = Stack[--top];
            Instack[v] = false;
            Belong[v] = scc;
            num[scc]++;
        } while (v != u);
    }
}

void init() {
    tot = 0;
    memset(head, -1, sizeof(head));
    memset(DFN, 0, sizeof(DFN));
    memset(Instack, false, sizeof(Instack));
    memset(num, 0, sizeof(num));
    Index = scc = top = 0;
}`,
    description: 'Tarjan 算法用于解决有向图的强连通分量（SCC）问题。'
  },
  {
    id: 'kuangbin-ds-1',
    name: 'RMQ (ST表) (kuangbin)',
    language: 'C++',
    difficulty: 'Medium',
    code: `/*
 * RMQ (Range Minimum/Maximum Query)
 * 预处理复杂度 O(nlogn)，查询 O(1)
 */
const int MAXN = 50010;
int dp[MAXN][20];
int mm[MAXN];

// 初始化 RMQ, b 数组下标从 1 开始
void initRMQ(int n, int b[]) {
    mm[0] = -1;
    for (int i = 1; i <= n; i++) {
        mm[i] = ((i & (i - 1)) == 0) ? mm[i - 1] + 1 : mm[i - 1];
        dp[i][0] = b[i];
    }
    for (int j = 1; j <= mm[n]; j++) {
        for (int i = 1; i + (1 << j) - 1 <= n; i++) {
            dp[i][j] = max(dp[i][j - 1], dp[i + (1 << (j - 1))][j - 1]);
        }
    }
}

// 查询区间 [x, y] 的最大值
int rmq(int x, int y) {
    int k = mm[y - x + 1];
    return max(dp[x][k], dp[y - (1 << k) + 1][k]);
}`,
    description: 'ST 表 (Sparse Table) 算法，用于解决静态区间的 RMQ 问题。'
  },
  {
    id: 'kuangbin-graph-2',
    name: 'Dijkstra + 堆优化 (kuangbin)',
    language: 'C++',
    difficulty: 'Medium',
    code: `/*
 * 使用优先队列优化 Dijkstra 算法
 * 复杂度 O(ElogE)
 * 注意对 vector<Edge>E[MAXN] 进行初始化后加边
 */
const int INF = 0x3f3f3f3f;
const int MAXN = 1000010;

struct qnode {
    int v;
    int c;
    qnode(int _v = 0, int _c = 0) : v(_v), c(_c) {}
    bool operator <(const qnode &r) const {
        return c > r.c;
    }
};

struct Edge {
    int v, cost;
    Edge(int _v = 0, int _cost = 0) : v(_v), cost(_cost) {}
};

std::vector<Edge> E[MAXN];
bool vis[MAXN];
int dist[MAXN];

// 点的编号从 1 开始
void Dijkstra(int n, int start) {
    memset(vis, false, sizeof(vis));
    for (int i = 1; i <= n; i++) dist[i] = INF;
    std::priority_queue<qnode> que;
    
    dist[start] = 0;
    que.push(qnode(start, 0));
    qnode tmp;
    
    while (!que.empty()) {
        tmp = que.top();
        que.pop();
        int u = tmp.v;
        if (vis[u]) continue;
        vis[u] = true;
        for (int i = 0; i < E[u].size(); i++) {
            int v = E[u][i].v;
            int cost = E[u][i].cost;
            if (!vis[v] && dist[v] > dist[u] + cost) {
                dist[v] = dist[u] + cost;
                que.push(qnode(v, dist[v]));
            }
        }
    }
}

void addedge(int u, int v, int w) {
    E[u].push_back(Edge(v, w));
}`,
    description: '使用优先队列（堆）优化的 Dijkstra 最短路算法，适用于稀疏图。'
  },
  {
    id: 'kuangbin-math-1',
    name: '高斯消元 (kuangbin)',
    language: 'C++',
    difficulty: 'Medium',
    code: `const double eps = 1e-9;
const int MAXN = 220;
double a[MAXN][MAXN], x[MAXN]; // 方程的左边的矩阵和等式右边的值, 求解之后 x 存的就是结果
int equ, var; // 方程数和未知数个数

/*
 * 返回 0 表示无解, 1 表示有解
 */
int Gauss() {
    int i, j, k, col, max_r;
    for (k = 0, col = 0; k < equ && col < var; k++, col++) {
        max_r = k;
        for (i = k + 1; i < equ; i++) {
            if (fabs(a[i][col]) > fabs(a[max_r][col]))
                max_r = i;
        }
        if (fabs(a[max_r][col]) < eps) return 0;
        if (k != max_r) {
            for (j = col; j < var; j++)
                swap(a[k][j], a[max_r][j]);
            swap(x[k], x[max_r]);
        }
        x[k] /= a[k][col];
        for (j = col + 1; j < var; j++) a[k][j] /= a[k][col];
        a[k][col] = 1;
        for (i = 0; i < equ; i++) {
            if (i != k) {
                x[i] -= x[k] * a[i][col];
                for (j = col + 1; j < var; j++) a[i][j] -= a[k][j] * a[i][col];
                a[i][col] = 0;
            }
        }
    }
    return 1;
}`,
    description: '用于求解线性方程组的高斯消元法（浮点数版本）。'
  }
];

const INITIAL_FILES: ResourceFile[] = [
  { id: '1', name: '数据结构笔记.pdf', size: '2.4 MB', type: 'pdf', uploadedAt: '10/10/2023', category: '课件' },
  { id: '2', name: '项目资源包.zip', size: '156 MB', type: 'zip', uploadedAt: '10/12/2023', category: '项目' },
  { id: '3', name: 'clean_code_cover.png', size: '1.2 MB', type: 'img', uploadedAt: '10/14/2023', category: '书籍' },
  { id: '4', name: 'main.py', size: '4 KB', type: 'code', uploadedAt: '10/18/2023', category: '项目' },
];

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_POSTS);
  const [files, setFiles] = useState<ResourceFile[]>(INITIAL_FILES);
  const [algos] = useState<Algorithm[]>(INITIAL_ALGOS);

  const handleAddPost = (post: BlogPost) => {
    setPosts([post, ...posts]);
    setCurrentView('blog');
  };

  const handleUpload = (file: ResourceFile) => {
    setFiles([file, ...files]);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard recentPosts={posts} recentAlgos={algos} recentFiles={files} onNavigate={setCurrentView} />;
      case 'blog':
        return <Blog posts={posts} onAddPost={handleAddPost} />;
      case 'algorithms':
        return <Algorithms algorithms={algos} />;
      case 'resources':
        return <Resources files={files} onUpload={handleUpload} />;
      default:
        return <Dashboard recentPosts={posts} recentAlgos={algos} recentFiles={files} onNavigate={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} onChangeView={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};