<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?=$this->e($title ?? 'My Site')?></title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        header { background: #fff; border-bottom: 1px solid #eee; padding: 1rem 0; }
        nav { display: flex; justify-content: space-between; align-items: center; }
        .logo { font-size: 1.5rem; font-weight: bold; color: #0066cc; text-decoration: none; }
        main { padding: 2rem 0; min-height: calc(100vh - 150px); }
        footer { background: #f5f5f5; padding: 2rem 0; text-align: center; border-top: 1px solid #eee; }
    </style>
    <?=$this->section('styles')?>
</head>
<body>
    <header>
        <div class="container">
            <nav>
                <a href="/" class="logo">My Site</a>
            </nav>
        </div>
    </header>

    <main>
                    <?php if (!empty($users)): ?>
                <aside style="margin-bottom: 2rem; padding: 1rem; background: #f9f9f9; border-radius: 8px;">
                    <h3>Users</h3>
                    <ul>
                        <?php foreach ($users as $user): ?>
                            <li><?= $this->e($user) ?></li>
                        <?php endforeach; ?>
                    </ul>
                </aside>
            <?php endif; ?>
        <div class="container">
            <?php if (isset($content)): ?>
                <?=$content?>
            <?php else: ?>
                <?=$this->section('content')?>
            <?php endif; ?>
        </div>
    </main>

    <footer>
        <div class="container">
            <p>&copy; <?=date('Y')?> My Site</p>
        </div>
    </footer>
    <?= $this->serverDataScript() ?>
    <script src="/app.js"></script>
    <?=$this->section('scripts')?>
</body>
</html>
