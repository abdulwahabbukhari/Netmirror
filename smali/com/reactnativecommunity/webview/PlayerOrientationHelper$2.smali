.class Lcom/reactnativecommunity/webview/PlayerOrientationHelper$2;
.super Ljava/lang/Object;
.source "PlayerOrientationHelper.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->enterPlayer(Landroid/app/Activity;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic val$activity:Landroid/app/Activity;

.field final synthetic val$mode:I


# direct methods
.method constructor <init>(Landroid/app/Activity;I)V
    .locals 0

    iput-object p1, p0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$2;->val$activity:Landroid/app/Activity;

    iput p2, p0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$2;->val$mode:I

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 4

    :try_start_0
    iget-object v0, p0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$2;->val$activity:Landroid/app/Activity;

    if-nez v0, :cond_0

    return-void

    :cond_0
    iget v1, p0, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$2;->val$mode:I

    const/4 v2, 0x1

    if-nez v1, :cond_2

    sget-object v1, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sListener:Landroid/view/OrientationEventListener;

    if-eqz v1, :cond_1

    invoke-virtual {v1}, Landroid/view/OrientationEventListener;->disable()V

    :cond_1
    invoke-virtual {v0, v2}, Landroid/app/Activity;->setRequestedOrientation(I)V

    goto :goto_0

    :cond_2
    sget-object v3, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sListener:Landroid/view/OrientationEventListener;

    if-nez v3, :cond_3

    new-instance v3, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$1;

    invoke-virtual {v0}, Landroid/app/Activity;->getApplicationContext()Landroid/content/Context;

    move-result-object v2

    invoke-direct {v3, v2, v0}, Lcom/reactnativecommunity/webview/PlayerOrientationHelper$1;-><init>(Landroid/content/Context;Landroid/app/Activity;)V

    sput-object v3, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sListener:Landroid/view/OrientationEventListener;

    :cond_3
    sget-object v2, Lcom/reactnativecommunity/webview/PlayerOrientationHelper;->sListener:Landroid/view/OrientationEventListener;

    invoke-virtual {v2}, Landroid/view/OrientationEventListener;->enable()V

    const/4 v2, 0x2

    if-ne v1, v2, :cond_4

    const/4 v1, 0x6

    invoke-virtual {v0, v1}, Landroid/app/Activity;->setRequestedOrientation(I)V

    goto :goto_0

    :cond_4
    const/4 v1, 0x1

    invoke-virtual {v0, v1}, Landroid/app/Activity;->setRequestedOrientation(I)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    goto :goto_0

    :catchall_0
    move-exception v0

    :goto_0
    return-void
.end method
